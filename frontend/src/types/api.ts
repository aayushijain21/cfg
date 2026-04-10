export interface QueryRequest {
  natural_language: string;
}

export interface QueryResponse {
  generated_sql: string;
  columns: string[];
  rows: (string | number | null)[][];
  row_count: number;
  execution_time_ms: number;
}
