import { ApiResponse } from './response.types';

export function OK<T>(
  message: string,
  data: T,
  meta?: Record<string, unknown>,
): ApiResponse<T> {
  return {
    success: true,
    message,
    ...(meta && { meta }),
    data,
  };
}
