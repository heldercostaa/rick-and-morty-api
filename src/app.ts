import { fastifyCors } from '@fastify/cors';
import fastify from 'fastify';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { errorHandler } from './error-handler';
import { logger } from './lib/pino';
import { routes } from './routes';

export const app = fastify();

app.addHook('preHandler', async (request, _reply) => {
  logger.trace(`[${request.method}] ${request.url}`);
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
app.setErrorHandler(errorHandler);

app.register(fastifyCors, { origin: '*' });

app.register(routes);
