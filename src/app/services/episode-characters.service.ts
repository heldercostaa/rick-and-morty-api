import { z } from 'zod';
import { RickAndMortyApi } from '@/infra/http/rick-and-morty-api';

const episodeCharactersParams = z.object({
  id: z.number(),
});

type EpisodeCharactersParams = z.input<typeof episodeCharactersParams>;

type EpisodeCharactersResult = {
  characters: {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: {
      name: string;
      url: string;
    };
    location: {
      name: string;
      url: string;
    };
    image: string;
    episode: string[];
    url: string;
    created: Date;
  }[];
};

export class EpisodeCharactersService {
  constructor(private rickAndMortyApi = new RickAndMortyApi()) {}

  async execute({ id }: EpisodeCharactersParams): Promise<EpisodeCharactersResult> {
    const episode = await this.rickAndMortyApi.getEpisode(id);

    const characterIds = episode.characters.map((url) => {
      const id = url.split('/').pop();
      return Number(id);
    });

    const characters = await this.rickAndMortyApi.getCharacters(characterIds);

    return { characters };
  }
}
