import type { FastifyInstance } from 'fastify';
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod';
import { ClientError } from './errors/client-error';
import { RickAndMortyApiError } from './errors/rick-and-morty-api-error';
import { logger } from './lib/pino';

type FastifyErrorHandler = FastifyInstance['errorHandler'];

export const errorHandler: FastifyErrorHandler = (error, _request, reply) => {
  if (hasZodFastifySchemaValidationErrors(error)) {
    logger.error(error.validation);

    const formattedErrors = error.validation.map((err) => ({
      field: err.instancePath.replace('/', ''),
      message: err.message,
    }));

    return reply.status(400).send({ message: 'Validation error', errors: formattedErrors });
  }

  if (error instanceof ClientError) {
    logger.error(error);
    return reply.status(400).send({ message: error.message });
  }

  if (error instanceof RickAndMortyApiError) {
    logger.error(error);
    return reply.status(500).send({ message: error.message });
  }

  logger.fatal({ err: error });
  return reply.status(500).send({ message: 'Internal server error' });
};
