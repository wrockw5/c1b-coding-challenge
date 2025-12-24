package com.c1b.challenge.service;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.cache.annotation.Cacheable;

@Service
public class TeamsServiceImpl implements TeamsService {
    private static final String API_URL = "https://v1.hockey.api-sports.io/teams";
    private static final int NHL_LEAGUE_ID = 57;

    @Autowired
    private RestTemplate rt;

    @Autowired
    private Environment env;

    @Cacheable(cacheNames = "teamsBySeason", key = "#season")
    @Override
    public JSONArray getTeamsList(Integer season) throws Exception {
        ResponseEntity<String> response = makeRequest(season);
        JSONObject responseJson = new JSONObject(response.getBody());
        int results = responseJson.getInt("results");
        if (response.getStatusCode().is2xxSuccessful() && results != 0) {
            return formatTeams(responseJson.getJSONArray("response"));
        }
        throw new Exception(response.getBody());
    }

    private ResponseEntity<String> makeRequest(Integer season) {
        HttpHeaders headers = new HttpHeaders();
        String apiKey = env.getProperty("api.key", "");
        headers.add("x-rapidapi-key", apiKey);              
        if (season < 2021 || season > 2023) {
            throw new IllegalArgumentException("Season must be between 2021 and 2023.");
        }
        String url = API_URL + "?league=" + NHL_LEAGUE_ID + "&season=" + season;
        return rt.exchange(url, HttpMethod.GET, new HttpEntity<>(headers), String.class);
    }

    private JSONArray formatTeams(JSONArray toFormat) {
        JSONArray formatted = new JSONArray();

        for (int i = 0; i < toFormat.length(); i++) {
            JSONObject teamObj = toFormat.getJSONObject(i);
            JSONObject formattedTeam = new JSONObject();
            formattedTeam.put("id", teamObj.getInt("id"));
            formattedTeam.put("name", teamObj.getString("name"));

            formatted.put(formattedTeam);
        }

        return formatted;
    }

}
