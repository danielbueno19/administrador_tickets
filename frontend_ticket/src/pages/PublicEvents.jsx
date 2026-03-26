import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { purchaseTicket } from '../apis/connectors/ticketConnector';
import TicketModal from '../components/TicketModal';

export default function PublicEvents() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [purchasing, setPurchasing] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const size = 10;

  const fetchPublicEvents = async (page, query = '') => {
    setLoading(true);
    try {
      const queryParam = query ? `&q=${encodeURIComponent(query)}` : '';
      const response = await fetch(
        `/api/v1/published-events?page=${page}&size=${size}${queryParam}`
      );
      
      if (!response.ok) {
        console.error('Response not OK:', response.status);
        setEvents([]);
        return;
      }
      
      const data = await response.json();
      
      if (data.content && Array.isArray(data.content)) {
        console.log('Events data:', data.content); // Debug
        setEvents(data.content);
      } else {
        setEvents([]);
      }
    } catch (error) {
      console.error('Error fetching public events. Is the backend running?', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(0);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchPublicEvents(page, debouncedSearch);
  }, [page, debouncedSearch]);

  const handlePurchase = async (ticketTypeId) => {
    setPurchasing(true);
    try {
      await purchaseTicket(selectedEvent.id, ticketTypeId);
      alert('Ticket purchased successfully!');
      setSelectedEvent(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to purchase ticket');
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading events...</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Public Events (Page {page})</h1>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search events by name or venue..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {events.map((event, index) => (
          <div
            key={event.id}
            onClick={() => navigate(`/events/${event.id}`, { state: { event } })}
            className={`w-full sm:w-[48%] lg:w-[31%] p-4 rounded-xl shadow-md border cursor-pointer hover:shadow-lg transition ${
              index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
            }`}
          >
            <h2 className="text-xl font-semibold mb-2">{event.name}</h2>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Start:</strong> {new Date(event.start).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>End:</strong> {new Date(event.end).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Venue:</strong> {event.venue}
            </p>
            <button
              onClick={() => setSelectedEvent(event)}
              className="mt-3 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Buy Ticket
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        <button
          onClick={() => setPage((prev) => Math.max(0, prev - 1))}
          disabled={page === 0}
          className="px-4 py-2 text-white bg-gray-800 rounded hover:bg-gray-900 disabled:bg-gray-400"
        >
          Previous
        </button>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="px-4 py-2 text-white bg-gray-800 rounded hover:bg-gray-900"
        >
          Next
        </button>
      </div>

      <TicketModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onPurchase={handlePurchase}
        purchasing={purchasing}
      />
    </div>
  );
}
