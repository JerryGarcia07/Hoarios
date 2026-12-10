import type { ErrorRequestHandler } from 'express';
import { logger } from '../../../infrastructure/logging/logger';

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  logger.error({ err: error }, 'Error no controlado en la API');

  response.status(500).json({
    error: 'Ha ocurrido un error interno.',
  });
};
