export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
}

export interface SearchResult {
  flights: any[];
  total: number;
}

