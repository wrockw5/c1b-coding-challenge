import './Games.scss';
import React, { Fragment, useEffect, useState } from 'react';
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

export default ({path}) => {

    const [games, setGames] = useState<Array<IGame>>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        setLoading(true);
        setError(null);

        fetchGamesList()
            .then(setGames)
            .catch((error) => setError(error?.message ?? 'Failed to load games.'))
            .finally(() => setLoading(false));

    }, []);

    return (
        <section className='Games'>
            <Nav currentPage={path}/>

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