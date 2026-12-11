import { Catch, HttpException, HttpStatus, Logger, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const details = exception instanceof HttpException ? exception.getResponse() : undefined;
    const errorMessage = typeof details === 'string'
      ? details
      : details && typeof details === 'object' && 'message' in details
        ? details.message
        : undefined;
    const message = status >= 500
      ? 'Internal server error'
      : Array.isArray(errorMessage)
        ? errorMessage.join('\n')
        : typeof errorMessage === 'string'
          ? errorMessage
          : `Request failed (${status})`;
    if (status >= 500) this.logger.error(`${request.method} ${request.url} failed`);
    response.status(status).json({ statusCode: status, message, path: request.url, timestamp: new Date().toISOString() });
  }
}
