package com.ticket.mappers;

import com.ticket.domain.dtos.ListTicketResponseDto;
import com.ticket.domain.dtos.ListTicketTypeResponseDto;
import com.ticket.domain.entities.Ticket;
import com.ticket.domain.entities.TicketType;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TicketMapper {

    ListTicketTypeResponseDto toListTicketTypeResponseDto(TicketType ticketType);

    ListTicketResponseDto toListTicketResponseDto(Ticket ticket);
}
