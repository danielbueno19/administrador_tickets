package com.ticket.mappers;

import com.ticket.domain.CreateEventRequest;
import com.ticket.domain.CreateTicketTypeRequest;
import com.ticket.domain.dtos.CreateEventRequestDto;
import com.ticket.domain.dtos.CreateEventResponseDto;
import com.ticket.domain.dtos.CreateTicketTypeRequestDto;
import com.ticket.domain.entities.Event;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface EventMapper {

    CreateTicketTypeRequest fromDto(CreateTicketTypeRequestDto dto);

    CreateEventRequest fromDto(CreateEventRequestDto dto);

    CreateEventResponseDto toDto(Event event);
}
