import { SearchResponse, HistoryItem, ServiceResult } from '../types';

const API_URL = import.meta.env.VITE_API_URL || '';

const mapResponseToService = (data: any): ServiceResult => {
  const payload = data.data || data; // Use data.data if nested, or data if flattened
  return {
    ...payload,
    id: data.canonical_id || data.PK?.replace('TERM#', '') || payload.id || Math.random().toString(),
    tags: payload.tags || [],
    definition: payload.definition || 'No definition available.',
  };
};

export async function searchService(query: string): Promise<SearchResponse> {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) {
    return { results: [], total: 0, query };
  }

  const response = await fetch(`${API_URL}/search?q=${encodeURIComponent(normalizedQuery)}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      return {
        results: [],
        total: 0,
        query: normalizedQuery,
      };
    }
    throw new Error('Failed to fetch search results');
  }
  
  const resultData = await response.json();

  // Extract array of items whether it's direct array or wrapped in a `results` property (cache hit)
  let rawItems: any[] = [];
  if (Array.isArray(resultData)) {
    rawItems = resultData;
  } else if (resultData.results && Array.isArray(resultData.results)) {
    rawItems = resultData.results;
  } else if (resultData.name || (resultData.data && resultData.data.name)) {
    // Single item fallback
    rawItems = [resultData];
  }

  const results = rawItems.map(mapResponseToService);

  return {
    results,
    total: results.length,
    query: normalizedQuery,
  };
}

export async function getHistory(cursor?: string | null): Promise<{ items: HistoryItem[], nextCursor: string | null, totalResults?: number, totalUniqueTerms?: number }> {
  const url = cursor ? `${API_URL}/history?cursor=${encodeURIComponent(cursor)}` : `${API_URL}/history`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch history');
  }
  
  const data = await response.json();
  
  // Handle legacy array response gracefully just in case the backend hasn't fully deployed
  if (Array.isArray(data)) {
    return { items: data, nextCursor: null };
  }
  
  return { 
    items: data.items || [], 
    nextCursor: data.nextCursor || null,
    totalResults: data.totalResults || 0,
    totalUniqueTerms: data.totalUniqueTerms || 0
  };
}
