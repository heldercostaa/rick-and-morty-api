import { z } from 'zod';
import { RickAndMortyApiError } from '@/errors/rick-and-morty-api-error';

const episodeResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  air_date: z.string(),
  episode: z.string(),
  characters: z.array(z.string()),
  url: z.string(),
  created: z.coerce.date(),
});

type EpisodeResponse = z.infer<typeof episodeResponseSchema>;

const characterResponseSchema = z.object({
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
});

type CharacterResponse = z.infer<typeof characterResponseSchema>;

export class RickAndMortyApi {
  private baseUrl = 'https://rickandmortyapi.com/api';

  async getEpisode(id: number): Promise<EpisodeResponse> {
    const response = await fetch(`${this.baseUrl}/episode/${id}`);

    const data = await response.json();

    if (!response.ok) {
      throw new RickAndMortyApiError((data as any)?.error);
    }

    return episodeResponseSchema.parse(data);
  }

  async getCharacters(ids: number[]): Promise<CharacterResponse[]> {
    const idsParam = ids.join(',');
    const response = await fetch(`${this.baseUrl}/character/${idsParam}`);

    const data = await response.json();

    if (!response.ok) {
      throw new RickAndMortyApiError((data as any)?.error);
    }

    // API returns object if single ID, array if multiple
    const characters = Array.isArray(data) ? data : [data];

    return z.array(characterResponseSchema).parse(characters);
  }
}
