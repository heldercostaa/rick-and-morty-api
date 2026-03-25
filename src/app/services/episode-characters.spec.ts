import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { EpisodeCharactersService } from './episode-characters.service';

describe('EpisodeCharactersService', () => {
  let service: EpisodeCharactersService;

  const getEpisodeMock = vi.fn();
  const getCharactersMock = vi.fn();

  beforeAll(() => {
    service = new EpisodeCharactersService({
      getEpisode: getEpisodeMock,
      getCharacters: getCharactersMock,
    } as any);
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterAll(() => {
    vi.restoreAllMocks();
  });

  it('should return characters for a given episode', async () => {
    getEpisodeMock.mockResolvedValue({
      characters: [
        'https://rickandmortyapi.com/api/character/1',
        'https://rickandmortyapi.com/api/character/2',
      ],
    });

    getCharactersMock.mockResolvedValue([
      { id: 1, name: 'Rick' },
      { id: 2, name: 'Morty' },
    ]);

    const sut = await service.execute({ id: 1 });

    expect(sut).toEqual({
      characters: [
        { id: 1, name: 'Rick' },
        { id: 2, name: 'Morty' },
      ],
    });

    expect(getEpisodeMock).toHaveBeenCalledWith(1);
    expect(getCharactersMock).toHaveBeenCalledWith([1, 2]);
  });

  it('should extract character ids correctly from urls', async () => {
    getEpisodeMock.mockResolvedValue({
      characters: [
        'https://rickandmortyapi.com/api/character/10',
        'https://rickandmortyapi.com/api/character/25',
      ],
    });

    getCharactersMock.mockResolvedValue([]);

    await service.execute({ id: 1 });

    expect(getCharactersMock).toHaveBeenCalledWith([10, 25]);
  });

  it('should handle empty character list', async () => {
    getEpisodeMock.mockResolvedValue({
      characters: [],
    });

    getCharactersMock.mockResolvedValue([]);

    const sut = await service.execute({ id: 1 });

    expect(sut).toEqual({ characters: [] });

    expect(getCharactersMock).toHaveBeenCalledWith([]);
  });
});
