package com.c1b.challenge.controller;

import org.springframework.http.ResponseEntity;

public interface TeamsController {
    ResponseEntity<String> getTeamsList(Integer season) throws Exception;
}
