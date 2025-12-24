package com.c1b.challenge.config;

import java.util.concurrent.TimeUnit;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.caffeine.CaffeineCache;
import org.springframework.cache.support.SimpleCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CacheConfig {

    @Bean
    public CacheManager cacheManager() {
        SimpleCacheManager manager = new SimpleCacheManager();

        CaffeineCache teamsBySeason = new CaffeineCache(
            "teamsBySeason",
            Caffeine.newBuilder()
                .maximumSize(9)
                .expireAfterWrite(3, TimeUnit.HOURS)
                .build()
        );
        CaffeineCache gamesBySeasonTeam = new CaffeineCache(
            "gamesBySeasonTeam",
            Caffeine.newBuilder()
                .maximumSize(200)
                .expireAfterWrite(3, TimeUnit.HOURS)
                .build()
        );

        manager.setCaches(java.util.List.of(teamsBySeason, gamesBySeasonTeam));
        return manager;
    }
}
