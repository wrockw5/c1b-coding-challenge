package com.c1b.challenge.service;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class GamesServiceImpl implements GamesService {

    private static final String API_URL = "https://v1.hockey.api-sports.io/games";   
    
    @Autowired
    private RestTemplate rt;

    @Autowired
    private Environment env;

    @Cacheable(
        cacheNames = "gamesBySeasonTeam",
        key = "T(String).valueOf(#season == null ? 2023 : #season) + ':' + T(String).valueOf(#team == null ? 702 : #team)"
    )
    @Override
    public JSONArray getGamesList(Integer season, Integer team) throws Exception {
        //defaults: Season 2023 and team Vegas Golden Knights
        if (season == null) season = 2023;
        if (team == null) team = 702;

        ResponseEntity<String> response = makeRequest(season, team);
        JSONObject responseJson = new JSONObject(response.getBody());
        int results = responseJson.getInt("results");
        if (response.getStatusCode().is2xxSuccessful() && results != 0) {
            return formatGames(responseJson.getJSONArray("response"));
        }
        throw new Exception(response.getBody());
    }

    private ResponseEntity<String> makeRequest(Integer season, Integer team) {
        HttpHeaders headers = new HttpHeaders();
        String apiKey = env.getProperty("api.key", "");
        headers.add("x-rapidapi-key", apiKey);

        if (season < 2021 || season > 2023) {
            throw new IllegalArgumentException("Season must be between 2021 and 2023.");
        }        
        if (team < 1) {
            throw new IllegalArgumentException("Not a valid team id.");
        }
        
        String url = API_URL + "?season=" + season + "&team=" + team;
        return rt.exchange(url, HttpMethod.GET, new HttpEntity<>(headers), String.class);
    }

    private JSONArray formatGames(JSONArray toFormat) {
        JSONArray formatted = new JSONArray();

        for (int i = 0; i < toFormat.length(); i++) {
            JSONObject game = toFormat.getJSONObject(i);
            JSONObject formattedGame = new JSONObject();
            formattedGame.put("date", game.getString("date"));
            formattedGame.put("awayTeam", game.getJSONObject("teams").getJSONObject("away").getString("name"));
            formattedGame.put("awayTeamLogo", game.getJSONObject("teams").getJSONObject("away").getString("logo"));
            formattedGame.put("homeTeam", game.getJSONObject("teams").getJSONObject("home").getString("name"));
            formattedGame.put("homeTeamLogo", game.getJSONObject("teams").getJSONObject("home").getString("logo"));
            formattedGame.put("awayScore", game.getJSONObject("scores").getInt("away"));
            formattedGame.put("homeScore", game.getJSONObject("scores").getInt("home"));

            formatted.put(formattedGame);
        }

        return formatted;
    }
}
