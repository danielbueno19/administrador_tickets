package com.ticket.controller;

import com.ticket.domain.dtos.ListPublishedEventResponseDto;
import com.ticket.mappers.EventMapper;
import com.ticket.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/api/v1/published-events")
@RequiredArgsConstructor
public class PublishedEventController {
    private final EventService eventService;
    private final EventMapper eventMapper;

    @GetMapping
    public ResponseEntity<Page<ListPublishedEventResponseDto>> listPublishedEvents(Pageable pageable){
        return ResponseEntity.ok(
                eventService.listPublishedEvents(pageable).map(eventMapper::toListPublishedEventResponseDto)
        );
    }
}
