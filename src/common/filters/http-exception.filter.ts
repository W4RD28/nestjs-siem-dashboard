import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter
  implements ExceptionFilter {
  catch(
    exception: unknown,
    host: ArgumentsHost,
  ) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (
      exception instanceof HttpException
    ) {
      const status = exception.getStatus();
      const error = exception.getResponse();

      const message =
        typeof error === 'string'
          ? error
          : (
            error as {
              message?: string | string[];
            }
          ).message;

      return response.status(status).json({
        success: false,
        message,
        errors: null,
      });
    }

    return response
      .status(
        HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .json({
        success: false,
        message: 'Internal server error',
        errors: null,
      });
  }
}
