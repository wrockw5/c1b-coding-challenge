const apiHost = 'http://localhost:3300';

export const fetchTeamsList = async (season: number) => {
    const apiResp = await fetch(`${apiHost}/teams/list?season=${season}`);

    if (!apiResp.ok)
        throw new Error(`Failed to fetch teams - ${apiResp.status}`);

    return apiResp.json();
};
