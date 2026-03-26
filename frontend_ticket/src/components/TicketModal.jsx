import React from 'react';

export default function TicketModal({ event, onClose, onPurchase, purchasing }) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-bold mb-4">{event.name}</h2>
        <p className="text-gray-600 mb-4">Select a ticket type:</p>
        
        <div className="space-y-2 mb-6">
          {event.ticketTypes?.map((ticket) => (
            <button
              key={ticket.id}
              onClick={() => onPurchase(ticket.id)}
              disabled={purchasing}
              className="w-full p-3 border rounded hover:bg-blue-50 disabled:bg-gray-100 text-left"
            >
              <div className="font-semibold">{ticket.name}</div>
              <div className="text-sm text-gray-600">${ticket.price}</div>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          disabled={purchasing}
          className="w-full px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
