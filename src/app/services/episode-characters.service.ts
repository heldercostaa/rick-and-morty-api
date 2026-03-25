import { z } from "zod";

const episodeCharactersParams = z.object({
  id: z.number(),
});

type EpisodeCharactersParams = z.input<typeof episodeCharactersParams>;

type EpisodeCharactersResult = {
  message: string;
};

export class EpisodeCharactersService {
  async execute({
    id,
  }: EpisodeCharactersParams): Promise<EpisodeCharactersResult> {
    return { message: `Chars of episode ${id}` };
  }
}
