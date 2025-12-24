package com.c1b.challenge.service;

import org.json.JSONArray;

public interface TeamsService {
    JSONArray getTeamsList(Integer season) throws Exception;
}
