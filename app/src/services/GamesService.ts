const apiHost = 'http://localhost:3300';

export const fetchGamesList = async (season: number, team: number) => {
    const apiResp = await fetch(`${apiHost}/games/list?season=${season}&team=${team}`);

    if (!apiResp.ok)
        throw new Error(`Failed to fetch games - ${apiResp.status}`);

    return apiResp.json();
};