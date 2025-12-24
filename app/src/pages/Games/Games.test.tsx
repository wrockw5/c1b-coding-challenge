import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router';
import Games from './Games';

import { fetchGamesList } from '../../services/GamesService';
import { fetchTeamsList } from '../../services/TeamsService';

jest.mock('../../services/GamesService', () => ({
  fetchGamesList: jest.fn(),
}));

jest.mock('../../services/TeamsService', () => ({
  fetchTeamsList: jest.fn(),
}));

const mockedFetchGamesList = fetchGamesList as jest.Mock;
const mockedFetchTeamsList = fetchTeamsList as jest.Mock;

const DEFAULT_SEASON = 2023;
const DEFAULT_TEAM_ID = 702;

describe('Games page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('loads teams and games on initial render (default season + VGK)', async () => {
    mockedFetchTeamsList.mockResolvedValue([
      { id: 702, name: 'Vegas Golden Knights', logo: '702.png' },
      { id: 703, name: 'Washington Capitals', logo: '703.png' },
    ]);

    mockedFetchGamesList.mockResolvedValue([
      {
        date: '2023-09-25T00:00:00+00:00',
        homeScore: 5,
        awayScore: 2,
        homeTeam: 'San Jose Sharks',
        awayTeam: 'Vegas Golden Knights',
        homeTeamLogo: '702.png',
        awayTeamLogo: '697.png',
      },
    ]);

    render(
      <MemoryRouter initialEntries={['/games']}>
        <Games path="/games" />
      </MemoryRouter>
    );

    const seasonSelect = screen.getByLabelText(/season/i);
    const teamSelect = screen.getByLabelText(/team/i);
    expect(seasonSelect).toBeInTheDocument();
    expect(teamSelect).toBeInTheDocument();

    await waitFor(() =>
      expect(mockedFetchTeamsList).toHaveBeenCalledWith(DEFAULT_SEASON)
    );

    expect(
      screen.getByRole('option', { name: /vegas golden knights/i })
    ).toBeInTheDocument();

    await waitFor(() =>
      expect(mockedFetchGamesList).toHaveBeenCalledWith(
        DEFAULT_SEASON,
        DEFAULT_TEAM_ID
      )
    );

    const vgkMatches = screen.getAllByText(/vegas golden knights/i);
    expect(vgkMatches.length).toBeGreaterThan(0);

    const otherTeamMatches = screen.getAllByText(/san jose sharks/i);
    expect(otherTeamMatches.length).toBeGreaterThan(0);

  });

  test('changing season refetches teams and games with defaults', async () => {
    mockedFetchTeamsList.mockResolvedValue([
      { id: 702, name: 'Vegas Golden Knights', logo: '702.png' },
    ]);
    mockedFetchGamesList.mockResolvedValue([]);

    render(
      <MemoryRouter initialEntries={['/games']}>
        <Games path="/games" />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(mockedFetchTeamsList).toHaveBeenCalledWith(DEFAULT_SEASON)
    );
    await waitFor(() =>
      expect(mockedFetchGamesList).toHaveBeenCalledWith(
        DEFAULT_SEASON,
        DEFAULT_TEAM_ID
      )
    );

    mockedFetchTeamsList.mockClear();
    mockedFetchGamesList.mockClear();

    const seasonSelect = screen.getByLabelText(/season/i);
    fireEvent.change(seasonSelect, { target: { value: '2022' } });

    await waitFor(() =>
      expect(mockedFetchTeamsList).toHaveBeenCalledWith(2022)
    );

    await waitFor(() =>
      expect(mockedFetchGamesList).toHaveBeenCalledWith(2022, DEFAULT_TEAM_ID)
    );
  });
});
