import type { FastifyInstance } from 'fastify';
import { EpisodeCharactersController } from './app/controllers/episode-characters.controller';

export function routes(app: FastifyInstance) {
  const episodeCharactersController = new EpisodeCharactersController();

  app.register(episodeCharactersController.handle, {
    prefix: '/episode-characters',
  });
}
