import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand, QueryCommand, BatchWriteCommand, PutCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { GoogleGenAI } from '@google/genai';

// 1. CONFIGURACIÓN E INICIALIZACIÓN
const TABLE_NAME = process.env.TABLE_NAME || '';
const client = new DynamoDBClient({});
const ddbDocClient = DynamoDBDocumentClient.from(client);

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

// El modelo que indicaste en tu documentación
const GEMINI_MODEL = process.env.GEMINI_MODEL!;

// 2. HANDLER PRINCIPAL
export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    const path = event.path;
    const method = event.httpMethod;

    if (path === '/search' && method === 'GET') return handleSearch(event);
    if (path === '/history' && method === 'GET') return getHistory(event);
    return response(404, { message: 'Not Found' });
};

// 3. LÓGICA DE BÚSQUEDA
async function handleSearch(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    const userInput = event.queryStringParameters?.q || '';
    const skipHistory = event.queryStringParameters?.skipHistory === 'true';
    const termId = userInput.toLowerCase().trim().replace(/\s+/g, '-');

    if (!userInput) return response(400, { message: 'Query is required' });

    // A. Buscar en DynamoDB
    const dbResult = await ddbDocClient.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { PK: `TERM#${termId}`, SK: 'INFO' }
    }));

    if (dbResult.Item) {
        const results = dbResult.Item.results || [dbResult.Item];
        if (!skipHistory) await logHistory(userInput, termId, results.length);
        return response(200, results.map((r: any) => ({ id: r.canonical_id || termId, ...r })));
    }

    console.log(`No encontrado en DB. Llamando a Gemini para: ${termId}`);

    // B. Si no existe, llamar a Gemini usando la nueva estructura de @google/genai
    const promptText = `Actúa como un diccionario técnico experto en Cloud (AWS, Azure, GCP).
        Analiza el término: "${userInput}".

        Si no tiene relación con Cloud, responde: {"is_cloud_service": false}.

        Si tiene relación, responde en JSON puro:
        {
        "is_cloud_service": true,
        "type": "single | list", 
        "results": [
            {
            "canonical_id": "id-unico-ej-aws-rds",
            "aliases": ["variante1", "variante2", "variante3", ""nombre-completo"],
            "data": {
                "name": "Nombre Oficial del Servicio",
                "acronym": "Sigla oficial (ej. S3, RDS, etc) o null si en caso no tiene",
                "provider": "AWS|Azure|GCP",
                "category": "Computo|Storage|Database|Serverless|etc",
                "definition": "Definición técnica clara y profesional...",
                "tags": ["tag1", "tag2", "tag3", etc],
                "launched": "Año de lanzamiento (ej. 2006)",
                "link": "URL de la documentación oficial de la página del proveedor"
            }
            }
        ]
    }`;

    // Estructura de contenidos según tu documentación
    const contents = [
        {
            role: 'user',
            parts: [{ text: promptText }],
        },
    ];

    // Usamos generateContent (no stream) para recibir el JSON completo de una vez
    const aiResult = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: contents
    });

    // Extraemos el texto de la respuesta (ajustado a @google/genai)
    const rawText = aiResult.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleanJson = rawText.replace(/```json|```/g, '').trim();
    const aiResponse = JSON.parse(cleanJson);

    if (!aiResponse.is_cloud_service) {
        return response(404, { message: 'El término no es un servicio cloud conocido' });
    }

    // C. Guardar Maestro + Alias (Bulk Save)
    const putRequests: any[] = [];
    const resultsForClient = aiResponse.results.map((r: any) => ({ id: r.canonical_id, ...r.data }));

    // 1. Guardamos la respuesta COMPLETA bajo el término que escribió el usuario.
    // Esto garantiza que si alguien busca "rds" y hay 3 resultados, se guarden los 3 juntos.
    putRequests.push({
        PutRequest: {
            Item: {
                PK: `TERM#${termId}`,
                SK: 'INFO',
                type: aiResponse.type,
                results: aiResponse.results, // Guardamos el array completo aquí
                expiresAt: Math.floor(Date.now() / 1000) + (90 * 24 * 60 * 60) // Cache de 90 días
            }
        }
    });

    // 2. Desglosamos cada servicio para guardarlo individualmente.
    // Esto "siembra" la base de datos con términos que el usuario no buscó pero la IA trajo.
    aiResponse.results.forEach((service: any) => {
        const keysToSave = new Set([
            service.canonical_id.toLowerCase().trim(),
            ...service.aliases.map((a: string) => a.toLowerCase().trim().replace(/\s+/g, '-'))
        ]);

        keysToSave.forEach(key => {
            // Evitamos duplicar la llave principal que ya pusimos arriba
            if (`TERM#${key}` === `TERM#${termId}`) return;

            putRequests.push({
                PutRequest: {
                    Item: {
                        PK: `TERM#${key}`,
                        SK: 'INFO',
                        ...service.data, // Guardamos la info plana para búsquedas directas
                        canonical_id: service.canonical_id
                    }
                }
            });
        });
    });

    // DynamoDB permite máximo 25 items por BatchWrite. 
    // Hacemos un slice preventivo por si hay demasiados alias.
    await ddbDocClient.send(new BatchWriteCommand({
        RequestItems: { [TABLE_NAME]: putRequests.slice(0, 25) }
    }));

    // Actualizar Estadísticas Globales
    await ddbDocClient.send(new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { PK: 'STATS#GLOBAL', SK: 'SUMMARY' },
        UpdateExpression: 'ADD total_results_sum :res, total_unique_terms :one',
        ExpressionAttributeValues: {
            ':res': aiResponse.results.length,
            ':one': 1
        }
    }));

    // D. Registrar en Historial (Respetando skipHistory)
    if (!skipHistory) {
        await logHistory(userInput, termId, aiResponse.results.length);
    }

    return response(200, resultsForClient);
}

// 4. LÓGICA DE HISTORIAL
async function getHistory(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    const cursor = event.queryStringParameters?.cursor;
    const limitPerPage = 10; // Ahora son 10 por página

    const queryParams: any = {
        TableName: TABLE_NAME,
        KeyConditionExpression: 'PK = :pk',
        ExpressionAttributeValues: { ':pk': 'HISTORY#GLOBAL' },
        ScanIndexForward: false,
        Limit: 40 // Leemos un margen mayor para encontrar 10 únicos
    };

    if (cursor) {
        queryParams.ExclusiveStartKey = {
            PK: 'HISTORY#GLOBAL',
            SK: decodeURIComponent(cursor)
        };
    }

    const result = await ddbDocClient.send(new QueryCommand(queryParams));
    const items = result.Items || [];

    const uniqueItems: any[] = [];
    const seen = new Set();
    let lastEvaluatedKeyInPage = null;

    for (const item of items) {
        if (!seen.has(item.term_id)) {
            seen.add(item.term_id);
            uniqueItems.push(item);
        }

        // Cuando llegamos a 10 únicos, guardamos el cursor y paramos
        if (uniqueItems.length === limitPerPage) {
            lastEvaluatedKeyInPage = item.SK;
            break;
        }
    }

    const statsResult = await ddbDocClient.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { PK: 'STATS#GLOBAL', SK: 'SUMMARY' }
    }));

    // Si la tabla es nueva, inicializamos en 0
    const stats = statsResult.Item || { total_results_sum: 0, total_unique_terms: 0 };

    return response(200, {
        items: uniqueItems,
        nextCursor: lastEvaluatedKeyInPage ? encodeURIComponent(lastEvaluatedKeyInPage) : null,
        // Agregamos los totales a la raíz del JSON
        totalResults: stats.total_results_sum,
        totalUniqueTerms: stats.total_unique_terms
    });
}

// 5. UTILIDADES
async function logHistory(originalInput: string, termId: string, count: number) {
    const now = new Date();
    await ddbDocClient.send(new PutCommand({
        TableName: TABLE_NAME,
        Item: {
            PK: 'HISTORY#GLOBAL',
            SK: now.toISOString(),
            user_input: originalInput,
            term_id: termId,
            result_count: count,
            expiresAt: Math.floor(now.getTime() / 1000) + (30 * 24 * 60 * 60)
        }
    }));
}

function response(statusCode: number, body: any): APIGatewayProxyResult {
    return {
        statusCode,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify(body)
    };
}