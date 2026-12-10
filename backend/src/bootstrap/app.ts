import express from 'express';
import { errorHandler } from '../interfaces/http/middlewares/error-handler';
import { notFoundHandler } from '../interfaces/http/middlewares/not-found';
import { healthRouter } from '../interfaces/http/routes/health.routes';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', healthRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
