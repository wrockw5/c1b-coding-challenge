import './Games.scss';
import React, { useEffect, useState } from 'react';
import Nav from '../../Components/Nav/Nav';
import { fetchGamesList } from '../../services/GamesService';

export interface IGame {
    date: string;
    homeScore: number;
    awayScore: number;
    homeTeam: string;
    awayTeam: string;
    homeTeamLogo: string;
    awayTeamLogo: string;
}

const START_SEASON = 2021;
const END_SEASON = 2023;

const SEASONS = Array.from(
    { length: END_SEASON - START_SEASON + 1 },
    (_, i) => START_SEASON + i
);

export default ({path}) => {

    const [games, setGames] = useState<Array<IGame>>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [season, setSeason] = useState<number>(END_SEASON);
    
    useEffect(() => {
        setLoading(true);
        setError(null);

        fetchGamesList(season)
            .then(setGames)
            .catch((error) => setError(error?.message ?? 'Failed to load games.'))
            .finally(() => setLoading(false));

    }, [season]);

    return (
        <section className='Games'>
            <Nav currentPage={path}/>

            <div className="seasonSelect">
                <label htmlFor="season">Season:</label>
                <select
                    id="season"
                    value={season}
                    onChange={(e) => setSeason(Number(e.target.value))}
                    disabled={loading}
                >
                    {SEASONS.map((y) => (
                        <option key={y} value={y}>
                            {y}
                        </option>
                    ))}
                </select>
            </div>

            {loading && <p>Loading games...</p>}
            {error && <p>Failed to load games.</p>}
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
                                <td><div className='logo'><img src={game.homeTeamLogo} alt={`${game.homeTeam} logo`} /></div><div className='teamName'>{game.homeTeam}</div></td>
                                <td><div className='logo'><img src={game.awayTeamLogo} alt={`${game.awayTeam} logo`} /></div><div className='teamName'>{game.awayTeam}</div></td>
                                <td>{game.homeScore}&nbsp;-&nbsp;{game.awayScore}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
};