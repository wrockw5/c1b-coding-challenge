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

    @Cacheable(value = "gamesBySeason", key = "#season")
    @Override
    public JSONArray getGamesList(Integer season) throws Exception {
        ResponseEntity<String> response = makeRequest(season);
        JSONObject responseJson = new JSONObject(response.getBody());
        int results = responseJson.getInt("results");
        if (response.getStatusCode().is2xxSuccessful() && results != 0) {
            return formatGames(responseJson.getJSONArray("response"));
        }
        throw new Exception(response.getBody());
    }

    private ResponseEntity<String> makeRequest(Integer season) {
        HttpHeaders headers = new HttpHeaders();
        String apiKey = env.getProperty("api.key", "");
        headers.add("x-rapidapi-key", apiKey);
        if (season == null) season = 2023;
        if (season < 2021 || season > 2023) {
            throw new IllegalArgumentException("Season must be between 2021 and 2023.");
        }
        return rt.exchange(API_URL + "?season=" + season + "&team=702", HttpMethod.GET, new HttpEntity<>(headers), String.class);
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
