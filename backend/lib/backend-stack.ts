import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as lambdaNodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as path from 'path';
import * as logs from 'aws-cdk-lib/aws-logs';

export class BackendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. DEFINICIÓN DE LA TABLA DYNAMODB (Single Table Design)
    const dictionaryTable = new dynamodb.Table(this, 'CloudDictionaryTable', {
      partitionKey: { name: 'PK', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'SK', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST, // Solo pagas por lo que usas (Free Tier friendly)
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOTA: En prod usa RETAIN para no perder datos al borrar el stack
      timeToLiveAttribute: 'expiresAt', // Para la limpieza automática del historial
    });

    // 2. FUNCIÓN LAMBDA (Node.js + TypeScript)
    const dictionaryLambda = new lambdaNodejs.NodejsFunction(this, 'DictionaryHandler', {
      memorySize: 256,
      timeout: cdk.Duration.seconds(28), // Tiempo suficiente para que la IA responda
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'handler',
      entry: path.join(__dirname, '../src/index.ts'), // Apunta a tu archivo de lógica
      environment: {
        TABLE_NAME: dictionaryTable.tableName,
        GEMINI_API_KEY: process.env.GEMINI_API_KEY || '', // Se lee del .env local al desplegar
      },
      bundling: {
        minify: true,
        sourceMap: true,
      },
      logGroup: new logs.LogGroup(this, 'DictionaryLogGroup', {
        retention: logs.RetentionDays.ONE_WEEK,
        removalPolicy: cdk.RemovalPolicy.DESTROY,
      }),
    });

    // 3. PERMISOS (Principio de Menor Privilegio)
    dictionaryTable.grantReadWriteData(dictionaryLambda);

    // 4. API GATEWAY (Punto de entrada para Next.js)
    const api = new apigateway.RestApi(this, 'CloudDictionaryApi', {
      restApiName: 'Cloud Dictionary Service',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS, // Ajusta esto luego a la URL de tu Next.js
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    // Recursos y Métodos
    const search = api.root.addResource('search');
    search.addMethod('GET', new apigateway.LambdaIntegration(dictionaryLambda));

    const history = api.root.addResource('history');
    history.addMethod('GET', new apigateway.LambdaIntegration(dictionaryLambda));
  }
}