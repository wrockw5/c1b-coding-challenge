import { fetchGamesList } from './GamesService';

describe('GamesService', () => {
    
  const mockFetch = jest.fn();

  beforeEach(() => {
    (global as any).fetch = mockFetch;
    mockFetch.mockReset();
  });

  it('calls the correct endpoint and returns JSON on success', async () => {
    const fakeJson = [{ id: 1 }];

    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(fakeJson),
    } as any);

    const result = await fetchGamesList(2023, 702);

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3300/games/list?season=2023&team=702'
    );
    expect(result).toEqual(fakeJson);
  });

  it('throws a helpful error when response is not ok', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: jest.fn(),
    } as any);

    await expect(fetchGamesList(2023, 702)).rejects.toThrow(
      'Failed to fetch games - 500'
    );
  });

});
