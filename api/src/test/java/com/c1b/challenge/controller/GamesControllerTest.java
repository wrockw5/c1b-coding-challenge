package com.c1b.challenge.controller;

import com.c1b.challenge.service.GamesService;
import org.json.JSONArray;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

@WebMvcTest(GamesControllerImpl.class)
class GamesControllerTest {

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private GamesService gamesService;

    @Test
    void getGamesList_withDefaultParams_ok() throws Exception {
        when(gamesService.getGamesList(any(), any()))
            .thenReturn(new JSONArray());

        mvc.perform(get("/games/list")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    void getGamesList_withParams_ok() throws Exception {
        when(gamesService.getGamesList(2023, 702))
            .thenReturn(new JSONArray());

        mvc.perform(get("/games/list")
                .param("season", "2023")
                .param("team", "702")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }
}
