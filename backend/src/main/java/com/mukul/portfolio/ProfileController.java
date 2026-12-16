package com.mukul.portfolio;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.time.Duration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Serves the portfolio profile (experience, projects, learning roadmap) as JSON.
 * The data lives in profile.json, which is shared with the React app so there
 * is one place to edit.
 */
@RestController
@RequestMapping("/api")
public class ProfileController {

    private final JsonNode profile;

    public ProfileController(ObjectMapper mapper) throws IOException {
        try (InputStream in = new ClassPathResource("profile.json").getInputStream()) {
            this.profile = mapper.readTree(in);
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<JsonNode> profile() {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofMinutes(5)).cachePublic())
                .body(profile);
    }
}
