package com.ticket.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class FulltextIndexInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(FulltextIndexInitializer.class);
    private final JdbcTemplate jdbc;

    public FulltextIndexInitializer(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public void run(ApplicationArguments args) {
        try {
            Integer count = jdbc.queryForObject(
                    "SELECT COUNT(DISTINCT INDEX_NAME) FROM information_schema.statistics " +
                            "WHERE table_schema = DATABASE() AND table_name = 'event' AND index_type = 'FULLTEXT'",
                    Integer.class);

            if (count == null || count == 0) {
                log.info("FULLTEXT index for event(name, venue) not found; creating...");
                jdbc.execute("ALTER TABLE event ADD FULLTEXT idx_event_name_venue (name, venue)");
                log.info("FULLTEXT index created.");
            } else {
                log.info("FULLTEXT index already exists.");
            }
        } catch (Exception e) {
            log.warn("Could not ensure FULLTEXT index for event(name, venue): {}", e.getMessage());
        }
    }
}