import {  Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Toaster } from 'react-hot-toast';
import Home from './pages/HomePage';
import CreateEvent from './pages/CreateEvent';
import EventListPage from './pages/ListEvent';
import EditEvent from './pages/EditEvent';
import PublicEvents from './pages/PublicEvents';
import EventDetails from './pages/EventDetails';
import MyTickets from './pages/MyTickets';
import ValidateTicket from './pages/ValidateTicket';

// Dummy components for pages (replace with your actual components)
// const Home = () => <div className="p-4 text-gray-800">Welcome to EventHub!</div>;
// const Events = () => <div className="p-4 text-gray-800">Events Page</div>;
// const CreateEvent = () => <div className="p-4 text-gray-800">Create Event</div>;

function App() {
  return (
      <>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/public-events" element={<PublicEvents />} />
        <Route path="/published-events" element={<PublicEvents />} />
        <Route path="/events" element={<EventListPage />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/events/edit/:id" element={<EditEvent />} />
        <Route path="/mytickets" element={<MyTickets />} />
        <Route path="/validate-ticket" element={<ValidateTicket />} />
        <Route path="/create-event" element={<CreateEvent />} />
      </Routes>
      </>
  );
}

export default App;
