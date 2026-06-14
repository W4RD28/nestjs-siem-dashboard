export interface ApiResponse<T> {
  success: boolean;
  message: string;
  meta?: Record<string, unknown>;
  data: T;
}
