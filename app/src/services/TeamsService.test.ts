import { fetchTeamsList } from './TeamsService';

describe('TeamsService', () => {

  const mockFetch = jest.fn();

  beforeEach(() => {
    (global as any).fetch = mockFetch;
    mockFetch.mockReset();
  });

  it('calls the correct endpoint and returns JSON on success', async () => {
    const fakeJson = [{ id: 702, name: 'Vegas Golden Knights' }];

    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(fakeJson),
    } as any);

    const result = await fetchTeamsList(2023);

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3300/teams/list?season=2023'
    );
    expect(result).toEqual(fakeJson);
  });

  it('throws a helpful error when response is not ok', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: jest.fn(),
    } as any);

    await expect(fetchTeamsList(2023)).rejects.toThrow(
      'Failed to fetch teams - 404'
    );
  });
  
});
