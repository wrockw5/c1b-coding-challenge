package com.c1b.challenge.service;

import org.json.JSONArray;

public interface GamesService {
    
    JSONArray getGamesList(Integer season, Integer team) throws Exception;
}
