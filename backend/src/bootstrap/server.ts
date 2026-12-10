import { createApp } from './app';
import { env } from '../config/env';
import { logger } from '../infrastructure/logging/logger';

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info({ port: env.PORT, environment: env.NODE_ENV }, 'API iniciada');
});

function shutdown(signal: string) {
  logger.info({ signal }, 'Cerrando la API');
  server.close((error) => {
    if (error) {
      logger.error({ err: error }, 'Error al cerrar la API');
      process.exit(1);
    }
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
