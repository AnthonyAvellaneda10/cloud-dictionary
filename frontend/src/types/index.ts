export type CloudProvider = 'AWS' | 'GCP' | 'Azure';

export interface ServiceResult {
  id: string;
  name: string;
  acronym?: string;
  provider: CloudProvider;
  category: string;
  definition: string;
  tags: string[];
  launched?: string;
  link?: string;
}

export interface SearchResponse {
  results: ServiceResult[];
  total: number;
  query: string;
}

export interface HistoryItem {
  user_input: string;
  term_id: string;
  SK: string; // The date in ISO format
  result_count?: number;
}

export interface ApiError {
  message: string;
  code?: string;
}

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';
export type Theme = 'light' | 'dark' | 'system';
