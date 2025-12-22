const apiHost = 'http://localhost:3300';

export const fetchGamesList = async () => {
    const apiResp = await fetch(`${apiHost}/games/list`);

    if (!apiResp.ok)
        throw new Error(`Failed to fetch games - ${apiResp.status}`);

    return apiResp.json();
};