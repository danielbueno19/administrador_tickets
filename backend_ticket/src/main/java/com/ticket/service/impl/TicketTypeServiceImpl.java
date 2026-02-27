package com.ticket.service.impl;

import com.ticket.domain.entities.Ticket;
import com.ticket.domain.entities.TicketStatusEnum;
import com.ticket.domain.entities.TicketType;
import com.ticket.domain.entities.User;
import com.ticket.exceptions.TicketSoldOutException;
import com.ticket.exceptions.TicketTypeNotFoundException;
import com.ticket.exceptions.UserNotFoundException;
import com.ticket.repository.TicketRepository;
import com.ticket.repository.TicketTypeRepository;
import com.ticket.repository.UserRepository;
import com.ticket.service.QrCodeService;
import com.ticket.service.TicketTypeService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TicketTypeServiceImpl implements TicketTypeService {

    private final UserRepository userRepository;
    private final TicketTypeRepository ticketTypeRepository;
    private final TicketRepository ticketRepository;
    private final QrCodeService qrCodeService;

    @Override
    @Transactional
    public Ticket purchaseTicket(UUID userId, UUID ticketTypeId) {
        User user = userRepository.findById(userId).orElseThrow(()-> new UserNotFoundException(
                "User with ID "+userId+" not found"
        ));

        TicketType ticketType = ticketTypeRepository.findByIdWithLock(ticketTypeId).orElseThrow(()-> new TicketTypeNotFoundException(
                "User with ID "+ticketTypeId+" not found"
        ));

        int purchasedTicket = ticketRepository.countByTicketTypeId(ticketTypeId);
        Integer totalAvalable = ticketType.getTotalAvailable();

        if(purchasedTicket + 1 > totalAvalable){
            throw new TicketSoldOutException();
        }

        Ticket ticket = new Ticket();
        ticket.setStatus(TicketStatusEnum.PURCHASED);
        ticket.setTicketType(ticketType);
        ticket.setPurchaser(user);

        Ticket savedTicket = ticketRepository.save(ticket);
        qrCodeService.generateQrCode(savedTicket);

        return ticketRepository.save(savedTicket);
    }
}
