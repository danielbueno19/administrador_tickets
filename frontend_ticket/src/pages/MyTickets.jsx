import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import keycloak from '../config/KeycloakService';
import { getTicketQrCode } from '../apis/connectors/getTicketQr';

export default function MyTickets() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [qrCodeUrl, setQrCodeUrl] = useState(null);

  useEffect(() => {
    if (!keycloak.authenticated) {
      toast.error('Please login to view your tickets');
      keycloak.login({ redirectUri: window.location.href });
      return;
    }
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      await keycloak.updateToken(30);
      
      const response = await fetch('/api/v1/tickets', {
        headers: { 'Authorization': `Bearer ${keycloak.token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setTickets(data.content || []);
      } else {
        toast.error('Error loading tickets');
      }
    } catch (error) {
      toast.error('Error loading tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleShowQr = async (ticket) => {
    try {
      const qrUrl = await getTicketQrCode(ticket.id);
      setQrCodeUrl(qrUrl);
      setSelectedTicket(ticket);
    } catch (error) {
      toast.error('Error loading QR code');
    }
  };

  const handleCloseQr = () => {
    if (qrCodeUrl) {
      URL.revokeObjectURL(qrCodeUrl);
    }
    setQrCodeUrl(null);
    setSelectedTicket(null);
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">My Tickets</h1>
      
      {tickets.length === 0 ? (
        <p className="text-center text-gray-500">No tickets purchased yet</p>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{ticket.ticketType.name}</h3>
                  <p className="text-gray-600">${ticket.ticketType.price.toLocaleString()}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-3 py-1 rounded text-sm ${
                    ticket.status === 'PURCHASED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {ticket.status}
                  </span>
                  <button
                    onClick={() => handleShowQr(ticket)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Show QR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTicket && qrCodeUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={handleCloseQr}>
          <div className="bg-white rounded-lg p-6 max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Ticket QR Code</h2>
              <button onClick={handleCloseQr} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            <div className="text-center">
              <p className="text-gray-700 mb-2">{selectedTicket.eventName}</p>
              <p className="text-gray-500 text-sm mb-4">{selectedTicket.ticketTypeName}</p>
              <img src={qrCodeUrl} alt="Ticket QR Code" className="mx-auto" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
