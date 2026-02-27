package com.ticket.repository;

import com.ticket.domain.entities.Event;
import com.ticket.domain.entities.EventStatusEnum;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface EventRepository extends JpaRepository<Event, UUID> {
    Page<Event> findByOrganizerId(UUID organizerId, Pageable pageable);
    Optional<Event> findByIdAndOrganizerId(UUID id, UUID organizerId);
    Page<Event> findByStatus(EventStatusEnum status, Pageable pageable);

    @Query(value = "SELECT * FROM event WHERE " +
            "status = 'PUBLISHED' AND " +
            "MATCH(name, venue) AGAINST(:searchTerm IN NATURAL LANGUAGE MODE)",
            countQuery = "SELECT COUNT(*) FROM event WHERE " +
                    "status = 'PUBLISHED' AND " +
                    "MATCH(name, venue) AGAINST(:searchTerm IN NATURAL LANGUAGE MODE)",
            nativeQuery = true)
    Page<Event> searchEvens(@Param("searchTerm") String searchTerm, Pageable pageable);

    Optional<Event> findByIdAndStatus(UUID id, EventStatusEnum status);

}
