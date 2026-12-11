import { Injectable, Logger, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestLogger implements NestMiddleware {
  private readonly logger = new Logger(RequestLogger.name);
  use(request: Request, response: Response, next: NextFunction) {
    const started = Date.now();
    response.on('finish', () => this.logger.log(`${request.method} ${request.originalUrl} ${response.statusCode} ${Date.now() - started}ms`));
    next();
  }
}
