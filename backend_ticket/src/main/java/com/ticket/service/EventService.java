package com.ticket.service;

import com.ticket.domain.CreateEventRequest;
import com.ticket.domain.entities.Event;

import java.util.UUID;

public interface EventService {
    Event createEvent(UUID organizerId, CreateEventRequest event);
}
