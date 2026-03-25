import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { EpisodeCharactersService } from '../services/episode-characters.service';

export class EpisodeCharactersController {
  public handle: FastifyPluginAsyncZod = async (server) => {
    server.get(
      '/:id',
      {
        schema: {
          summary: 'Get all characters information of an episode route',
          params: z.object({ id: z.coerce.number() }),
          response: {
            200: z.object({
              characters: z.array(
                z.object({
                  id: z.number(),
                  name: z.string(),
                  status: z.string(),
                  species: z.string(),
                  type: z.string(),
                  gender: z.string(),
                  origin: z.object({
                    name: z.string(),
                    url: z.string(),
                  }),
                  location: z.object({
                    name: z.string(),
                    url: z.string(),
                  }),
                  image: z.string(),
                  episode: z.array(z.string()),
                  url: z.string(),
                  created: z.coerce.date(),
                })
              ),
            }),
            400: z.object({
              message: z.string(),
              errors: z
                .array(
                  z.object({
                    field: z.string(),
                    message: z.string(),
                  })
                )
                .optional(),
            }),
          },
        },
      },
      async (request, reply) => {
        const { id } = request.params;

        const episodeCharactersService = new EpisodeCharactersService();

        const { characters } = await episodeCharactersService.execute({ id });

        return reply.status(200).send({ characters });
      }
    );
  };
}
