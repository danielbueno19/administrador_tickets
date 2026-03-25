package com.ticket.controller;

import com.ticket.domain.dtos.TicketValidationRequestDto;
import com.ticket.domain.dtos.TicketValidationResponseDto;
import com.ticket.domain.entities.TicketValidation;
import com.ticket.domain.entities.TicketValidationMethodEnum;
import com.ticket.mappers.TicketValidationMapper;
import com.ticket.service.TicketValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/ticket-validations")
public class TicketValidationController {
    private final TicketValidationService ticketValidationService;
    private final TicketValidationMapper ticketValidationMapper;

    @PostMapping
    public ResponseEntity<TicketValidationResponseDto> validateTicket(@RequestBody TicketValidationRequestDto validationRequestDto){
        TicketValidationMethodEnum method = validationRequestDto.getMethod();
        TicketValidation ticketValidation;

        if(TicketValidationMethodEnum.MANUAL.equals(method)){
            ticketValidation = ticketValidationService.validateTicketManually(validationRequestDto.getId());
        } else {
            ticketValidation = ticketValidationService.validateTicketByQrCode(validationRequestDto.getId());
        }
        return ResponseEntity.ok(ticketValidationMapper.toTicketValidationResponseDto(ticketValidation));
    }
}
