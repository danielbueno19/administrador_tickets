package com.ticket.service;

import com.ticket.domain.entities.Ticket;

public interface QrCodeService {

    void generateQrCode(Ticket ticket);
}
