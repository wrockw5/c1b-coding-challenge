import './Games.scss';
import React, { useEffect, useState } from 'react';
import Nav from '../../Components/Nav/Nav';
import { fetchGamesList } from '../../services/GamesService';
import { fetchTeamsList } from '../../services/TeamsService';

export interface IGame {
  date: string;
  homeScore: number;
  awayScore: number;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
}

export interface ITeam {
  id: number;
  name: string;
  logo: string;
}

const START_SEASON = 2021;
const END_SEASON = 2023;
const DEFAULT_SEASON = END_SEASON;
//Vegas Golden Knights id
const DEFAULT_TEAM = 702;

const SEASONS = Array.from(
  { length: END_SEASON - START_SEASON + 1 },
  (_, i) => START_SEASON + i
);

export default ({ path }) => {
    const [games, setGames] = useState<Array<IGame>>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [season, setSeason] = useState<number>(DEFAULT_SEASON);
    const [teams, setTeams] = useState<Array<ITeam>>([]);
    const [teamsLoading, setTeamsLoading] = useState(true);
    const [team, setTeam] = useState<number>(DEFAULT_TEAM);

    useEffect(() => {
        setError(null);
        setTeamsLoading(true);
        setTeam(DEFAULT_TEAM);

        setTeams([]);
        fetchTeamsList(season)
            .then(setTeams)
            .catch((err) => setError(err?.message ?? 'Failed to load teams.'))
            .finally(() => setTeamsLoading(false));
    }, [season]);

    useEffect(() => {
        if (teamsLoading) return;
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetchGamesList(season, team)
            .then((data) => {
            if (!cancelled) setGames(data);
            })
            .catch((err) => {
            if (!cancelled) setError(err?.message ?? 'Failed to load games.');
            })
            .finally(() => {
            if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [season, team, teamsLoading]);

    return (
        <section className='Games'>
        <Nav currentPage={path} />

        <div className="filters">
            <div className="seasonSelect">
                <label htmlFor="season">Season:</label>
                <select
                    id="season"
                    value={season}
                    onChange={(e) => setSeason(Number(e.target.value))}
                    disabled={loading || teamsLoading}
                >
                    {SEASONS.map((season) => (
                    <option key={season} value={season}>
                        {season}
                    </option>
                    ))}
                </select>
            </div>

            <div className="teamSelect">
                <label htmlFor="team">Team:</label>
                <select
                    id="team"
                    value={team}
                    onChange={(e) => setTeam(Number(e.target.value))}
                    disabled={teamsLoading || teams.length === 0}
                >
                    {(teamsLoading || teams.length === 0) && (
                        <option value={DEFAULT_TEAM}>
                            {teamsLoading ? 'Loading Teams...' : null}
                        </option>
                    )}

                    {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                        {team.name}
                    </option>
                    ))}
                </select>
            </div>
        </div>

        {(loading || teamsLoading) && <p>Loading...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && (
            <table>
                <thead>
                    <tr>
                    <th>Date</th>
                    <th>Home Team</th>
                    <th>Away Team</th>
                    <th>Result</th>
                    </tr>
                </thead>
                <tbody>
                    {games?.map((game: IGame, index) => (
                    <tr key={index}>
                        <td>{new Date(game.date).toLocaleString()}</td>
                        <td>
                            <div className='logo'>
                                <img src={game.homeTeamLogo} alt={`${game.homeTeam} logo`} />
                            </div>
                            <div className='teamName'>{game.homeTeam}</div>
                        </td>
                        <td>
                            <div className='logo'>
                                <img src={game.awayTeamLogo} alt={`${game.awayTeam} logo`} />
                            </div>
                            <div className='teamName'>{game.awayTeam}</div>
                        </td>
                        <td>{game.homeScore}&nbsp;-&nbsp;{game.awayScore}</td>
                    </tr>
                    ))}
                </tbody>
            </table>
        )}
        </section>
    );
};
