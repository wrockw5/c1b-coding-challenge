const apiHost = 'http://localhost:3300';

export const fetchGamesList = async () => {
    // const apiResp = await fetch(apiHost + '/games/list');
    // return await apiResp.json();
    return [
        {
        "date": "2023-09-25T00:00:00+00:00",
        "homeScore": 5,
        "awayTeam": "Vegas Golden Knights",
        "awayScore": 2,
        "homeTeam": "San Jose Sharks",
        "awayTeamLogo": "https://media.api-sports.io/hockey/teams/702.png",
        "homeTeamLogo": "https://media.api-sports.io/hockey/teams/697.png"
    },
    {
        "date": "2023-09-26T01:00:00+00:00",
        "homeScore": 3,
        "awayTeam": "Vegas Golden Knights",
        "awayScore": 2,
        "homeTeam": "Colorado Avalanche",
        "awayTeamLogo": "https://media.api-sports.io/hockey/teams/702.png",
        "homeTeamLogo": "https://media.api-sports.io/hockey/teams/679.png"
    },
    {
        "date": "2023-09-28T02:00:00+00:00",
        "homeScore": 3,
        "awayTeam": "Los Angeles Kings",
        "awayScore": 4,
        "homeTeam": "Vegas Golden Knights",
        "awayTeamLogo": "https://media.api-sports.io/hockey/teams/685.png",
        "homeTeamLogo": "https://media.api-sports.io/hockey/teams/702.png"
    },
    {
        "date": "2023-09-30T02:00:00+00:00",
        "homeScore": 3,
        "awayTeam": "Arizona Coyotes",
        "awayScore": 1,
        "homeTeam": "Vegas Golden Knights",
        "awayTeamLogo": "https://media.api-sports.io/hockey/teams/671.png",
        "homeTeamLogo": "https://media.api-sports.io/hockey/teams/702.png"
    },
    ];
}