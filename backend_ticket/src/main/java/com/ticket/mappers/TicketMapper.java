package com.ticket.mappers;

import com.ticket.domain.dtos.GetTicketResponseDto;
import com.ticket.domain.dtos.ListTicketResponseDto;
import com.ticket.domain.dtos.ListTicketTypeResponseDto;
import com.ticket.domain.entities.Ticket;
import com.ticket.domain.entities.TicketType;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TicketMapper {

    ListTicketTypeResponseDto toListTicketTypeResponseDto(TicketType ticketType);

    ListTicketResponseDto toListTicketResponseDto(Ticket ticket);

    @Mapping(source = "ticket.ticketType.price", target = "price")
    @Mapping(source = "ticket.ticketType.description", target = "description")
    @Mapping(source = "ticket.ticketType.event.name", target = "eventName")
    @Mapping(source = "ticket.ticketType.event.venue", target = "eventVenue")
    @Mapping(source = "ticket.ticketType.event.start", target = "eventStart")
    @Mapping(source = "ticket.ticketType.event.end", target = "eventEnd")
    GetTicketResponseDto toGetTicketResponseDto(Ticket ticket);
}
