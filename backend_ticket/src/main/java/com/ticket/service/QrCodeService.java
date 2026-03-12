package com.ticket.service;

import com.ticket.domain.entities.Ticket;

import java.util.UUID;

public interface QrCodeService {

    void generateQrCode(Ticket ticket);
    byte[] getQrCodeImageForUserAndTicket(UUID userId, UUID ticketId);
}
