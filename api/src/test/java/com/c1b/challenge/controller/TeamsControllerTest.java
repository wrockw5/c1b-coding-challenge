package com.c1b.challenge.controller;

import com.c1b.challenge.service.TeamsService;
import org.json.JSONArray;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

@WebMvcTest(TeamsControllerImpl.class)
class TeamsControllerTest {

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private TeamsService teamsService;

    @Test
    void getTeamsList_noParams_badRequest() throws Exception {
        mvc.perform(get("/teams/list"))
            .andExpect(status().isBadRequest());
    }

    @Test
    void getTeamsList_withParams_ok() throws Exception {
        when(teamsService.getTeamsList(2023))
            .thenReturn(new JSONArray());

        mvc.perform(get("/teams/list")
                .param("season", "2023")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }
}
