import React, { useEffect, useState } from 'react';

export default function PublicEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const size = 10;

  const fetchPublicEvents = async (page) => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/v1/published-events?page=${page}&size=${size}`
      );
      
      if (!response.ok) {
        console.error('Response not OK:', response.status);
        setEvents([]);
        return;
      }
      
      const data = await response.json();
      
      if (data.content && Array.isArray(data.content)) {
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
    fetchPublicEvents(page);
  }, [page]);

  if (loading) return <p className="text-center mt-10">Loading events...</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Public Events (Page {page})</h1>
      <div className="flex flex-wrap gap-4">
        {events.map((event, index) => (
          <div
            key={event.id}
            className={`w-full sm:w-[48%] lg:w-[31%] p-4 rounded-xl shadow-md border ${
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
    </div>
  );
}
