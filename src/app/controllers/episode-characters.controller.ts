import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { EpisodeCharactersService } from "../services/episode-characters.service";

export class EpisodeCharactersController {
  public handle: FastifyPluginAsyncZod = async (server) => {
    server.get(
      "/:id",
      {
        schema: {
          summary: "Get all characters information of an episode route",
          params: z.object({ id: z.coerce.number() }),
          response: {
            200: z.object({ message: z.string() }),
            400: z.object({ message: z.string() }),
          },
        },
      },
      async (request, reply) => {
        const { id } = request.params;

        const episodeCharactersService = new EpisodeCharactersService();

        const { message } = await episodeCharactersService.execute({ id });

        return reply.status(200).send({ message });
      },
    );
  };
}
