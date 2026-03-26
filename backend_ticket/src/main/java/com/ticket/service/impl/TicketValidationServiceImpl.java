package com.ticket.service.impl;

import com.ticket.domain.entities.*;
import com.ticket.exceptions.QrCodeNotFoundException;
import com.ticket.exceptions.TicketNotFoundException;
import com.ticket.repository.QrCodeRepository;
import com.ticket.repository.TicketRepository;
import com.ticket.repository.TicketValidationRepository;
import com.ticket.service.TicketValidationService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@Transactional
@RequiredArgsConstructor
public class TicketValidationServiceImpl implements TicketValidationService {

    private final QrCodeRepository qrCodeRepository;
    private final TicketRepository ticketRepository;
    private final TicketValidationRepository ticketValidationRepository;

    @Override
    public TicketValidation validateTicketByQrCode(UUID qrCodeId) {
        QrCode qrCode = qrCodeRepository.findByIdAndStatus(qrCodeId, QrCodeStatusEmun.ACTIVE)
                .orElseThrow(()-> new QrCodeNotFoundException(
                "QR code with ID " + qrCodeId + "was not found"
                )
        );

        Ticket ticket = qrCode.getTicket();
        return getTicketValidation(ticket, TicketValidationMethodEnum.QR_CODE);
    }

    @Override
    public TicketValidation validateTicketManually(UUID ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId).orElseThrow(TicketNotFoundException::new);

        return getTicketValidation(ticket, TicketValidationMethodEnum.MANUAL);
    }

    private TicketValidation getTicketValidation(Ticket ticket, TicketValidationMethodEnum ticketValidationMethodEnum) {
        TicketValidation ticketValidation = new TicketValidation();

        ticketValidation.setTicket(ticket);
        ticketValidation.setValidationMethod(ticketValidationMethodEnum);

        TicketValidationStatusEnum ticketValidationStatusEnum = ticket.getValidations().stream()
                .filter(validation -> TicketValidationStatusEnum.VALID.equals(validation.getStatus()))
                .findFirst()
                .map(validation -> TicketValidationStatusEnum.INVALID)
                .orElse(TicketValidationStatusEnum.VALID);

        ticketValidation.setStatus(ticketValidationStatusEnum);

        return ticketValidationRepository.save(ticketValidation);
    }
}
