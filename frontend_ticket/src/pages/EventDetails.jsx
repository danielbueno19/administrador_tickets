import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import keycloak from '../config/KeycloakService';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [event, setEvent] = useState(location.state?.event || null);
  const [ticketTypes, setTicketTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTicketTypes();
  }, [id]);

  const fetchTicketTypes = async () => {
    try {
      const headers = keycloak.authenticated 
        ? { 'Authorization': `Bearer ${keycloak.token}` }
        : {};

      const response = await fetch(`/api/v1/events/${id}/ticket-types`, { headers });
      
      if (response.ok) {
        setTicketTypes(await response.json());
      } else {
        toast.error('Error loading tickets');
      }
    } catch (error) {
      toast.error('Error loading tickets');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (ticketTypeId) => {
    if (!keycloak.authenticated) {
      toast.error('Please login to purchase tickets');
      keycloak.login({ redirectUri: window.location.href });
      return;
    }

    try {
      // Actualizar token si es necesario
      await keycloak.updateToken(30);
      
      const response = await fetch(
        `/api/v1/events/${id}/ticket-types/${ticketTypeId}/tickets`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${keycloak.token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.ok) {
        toast.success('Ticket purchased successfully!');
        navigate('/mytickets');
      } else if (response.status === 401) {
        toast.error('Session expired. Please login again');
        keycloak.login({ redirectUri: window.location.href });
      } else {
        const error = await response.text();
        toast.error(error || 'Failed to purchase ticket');
      }
    } catch (error) {
      toast.error('Error purchasing ticket');
      console.error(error);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!event) return <p className="text-center mt-10">Event not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600 hover:underline">
        ← Back
      </button>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{event.name}</h1>
        <p className="text-gray-600 mb-2">
          <strong>Start:</strong> {new Date(event.start).toLocaleString()}
        </p>
        <p className="text-gray-600 mb-2">
          <strong>End:</strong> {new Date(event.end).toLocaleString()}
        </p>
        <p className="text-gray-600">
          <strong>Venue:</strong> {event.venue}
        </p>
      </div>

      <h2 className="text-2xl font-bold mb-4">Available Tickets</h2>
      <div className="space-y-4">
        {ticketTypes.map((ticket) => (
          <div key={ticket.id} className="bg-white rounded-lg shadow-md p-4 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">{ticket.name}</h3>
              <p className="text-gray-600">${ticket.price}</p>
              <p className="text-sm text-gray-500">Available: {ticket.quantity}</p>
            </div>
            <button
              onClick={() => handlePurchase(ticket.id)}
              disabled={ticket.quantity === 0}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {ticket.quantity === 0 ? 'Sold Out' : 'Buy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
