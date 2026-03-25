import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { app } from '@/app';

const getEpisodeMock = vi.fn();
const getCharactersMock = vi.fn();

vi.mock('@/infra/http/rick-and-morty-api', () => {
  return {
    RickAndMortyApi: vi.fn().mockImplementation(function () {
      return {
        getEpisode: getEpisodeMock,
        getCharacters: getCharactersMock,
      };
    }),
  };
});

describe('Episode characters endpoint (E2E)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should list all the characters of an episode', async () => {
    getEpisodeMock.mockResolvedValue({
      characters: [
        'https://rickandmortyapi.com/api/character/1',
        'https://rickandmortyapi.com/api/character/2',
      ],
    });

    getCharactersMock.mockResolvedValue([
      {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth (C-137)', url: '' },
        location: { name: 'Citadel of Ricks', url: '' },
        image: 'https://example.com/rick.png',
        episode: [],
        url: '',
        created: new Date(),
      },
      {
        id: 2,
        name: 'Morty Smith',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth (C-137)', url: '' },
        location: { name: 'Earth', url: '' },
        image: 'https://example.com/morty.png',
        episode: [],
        url: '',
        created: new Date(),
      },
    ]);

    const response = await request(app.server).get('/episode-characters/1').send();

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      characters: [
        expect.objectContaining({
          id: 1,
          name: 'Rick Sanchez',
        }),
        expect.objectContaining({
          id: 2,
          name: 'Morty Smith',
        }),
      ],
    });

    expect(getEpisodeMock).toHaveBeenCalledTimes(1);
    expect(getEpisodeMock).toHaveBeenCalledWith(1);

    expect(getCharactersMock).toHaveBeenCalledTimes(1);
    expect(getCharactersMock).toHaveBeenCalledWith([1, 2]);
  });

  it('should return 400 when id is invalid', async () => {
    const response = await request(app.server).get('/episode-characters/invalid').send();

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
  });

  it('should handle empty characters list', async () => {
    getEpisodeMock.mockResolvedValue({
      characters: [],
    });

    getCharactersMock.mockResolvedValue([]);

    const response = await request(app.server).get('/episode-characters/1').send();

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      characters: [],
    });

    expect(getCharactersMock).toHaveBeenCalledWith([]);
  });
});
