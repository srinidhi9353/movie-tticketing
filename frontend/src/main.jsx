import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Booking from './pages/Booking';
import LoginSignup from './pages/LoginSignup';
import CoverPage from './pages/CoverPage';

// New components for the additional sections
function Events() {
  const navigate = useNavigate();
  
  const comedyShows = [
    {
      id: 1,
      title: "Laugh Out Loud Comedy Night",
      date: "Sat, Nov 30, 2025",
      time: "8:00 PM",
      venue: "PVR Orion Mall",
      price: 500,
      image: "/images/laugh out loud.webp",
      description: "An evening of hilarious stand-up comedy featuring top comedians from across India.",
      type: "comedy"
    },
    {
      id: 2,
      title: "Bengaluru Comedy Club Special",
      date: "Fri, Dec 6, 2025",
      time: "7:30 PM",
      venue: "Jungle Lodges & Resorts",
      price: 400,
      image: "/images/comedy club.avif",
      description: "Weekly comedy show featuring local and national comedians in an intimate setting.",
      type: "comedy"
    },
    {
      id: 3,
      title: "Kannada Comedy Night",
      date: "Sun, Dec 15, 2025",
      time: "6:00 PM",
      venue: "Rabindra Kalakshetra",
      price: 300,
      image: "/images/kannada comedy.avif",
      description: "Celebrating Kannada humor with local comedians performing in the local language.",
      type: "comedy"
    }
  ];

  const otherShows = [
    {
      id: 4,
      title: "Magic Show - Mystical Wonders",
      date: "Sat, Nov 23, 2025",
      time: "5:00 PM",
      venue: "Phoenix Marketcity",
      price: 400,
      image: "/images/magic show.webp",
      description: "Experience mind-blowing magic tricks and illusions by renowned magicians.",
      type: "magic"
    },
    {
      id: 5,
      title: "Theater Play - Love in the Time of Cholera",
      date: "Sun, Dec 1, 2025",
      time: "7:00 PM",
      venue: "Ranga Shankara",
      price: 300,
      image: "/images/theatre play.webp",
      description: "A classic theatrical performance based on Gabriel Garcia Marquez's masterpiece.",
      type: "theater"
    }
  ];

  const handleBookNow = (event) => {
    navigate(`/event-booking/${event.id}`, { state: { event } });
  };

  // Image error handler
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Events & Shows</h1>
      
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-orange-400">Comedy Shows</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {comedyShows.map(show => (
            <div key={show.id} className="bg-gray-900/50 rounded-xl overflow-hidden transition-transform hover:scale-[1.02]">
              <img 
                src={show.image} 
                alt={show.title} 
                className="w-full h-48 object-cover" 
                onError={handleImageError}
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{show.title}</h3>
                <p className="text-sm opacity-80 mb-3">{show.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    {show.date}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    {show.time}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {show.venue}
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-orange-400 font-bold">₹{show.price}</span>
                  <button 
                    onClick={() => handleBookNow(show)}
                    className="bms-btn px-4 py-1 text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-bold mb-4 text-orange-400">Other Shows</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherShows.map(show => (
            <div key={show.id} className="bg-gray-900/50 rounded-xl overflow-hidden transition-transform hover:scale-[1.02]">
              <img 
                src={show.image} 
                alt={show.title} 
                className="w-full h-48 object-cover" 
                onError={handleImageError}
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{show.title}</h3>
                <p className="text-sm opacity-80 mb-3">{show.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    {show.date}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    {show.time}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {show.venue}
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-orange-400 font-bold">₹{show.price}</span>
                  <button 
                    onClick={() => handleBookNow(show)}
                    className="bms-btn px-4 py-1 text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Component for event booking
function EventBooking() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const event = location.state?.event;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  // Mock booked seats for demonstration
  const [bookedSeats] = useState(['A1', 'A2', 'B3', 'C5', 'D7']);
  
  // Generate theater seats (10 rows A-J, 15 seats per row)
  const generateSeats = () => {
    const rows = [];
    for (let i = 0; i < 10; i++) {
      const rowLabel = String.fromCharCode(65 + i); // A, B, C, ...
      const seats = [];
      for (let j = 1; j <= 15; j++) {
        const seatId = `${rowLabel}${j}`;
        seats.push(seatId);
      }
      rows.push({ rowLabel, seats });
    }
    return rows;
  };
  
  const theaterRows = generateSeats();
  
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // Can't select booked seats
    
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(s => s !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };
  
  const getSeatClass = (seatId) => {
    if (bookedSeats.includes(seatId)) {
      return 'bg-red-500/50 cursor-not-allowed'; // Booked seat
    } else if (selectedSeats.includes(seatId)) {
      return 'bg-orange-500 border-orange-300'; // Selected seat
    } else {
      return 'bg-gray-700 hover:bg-gray-600'; // Available seat
    }
  };
  
  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    const amount = selectedSeats.length * (event.price || 500);
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    
    // In a real app, this would make an API call to book the seats
    alert(`Booking successful!\nEvent: ${event.title}\nSeats: ${selectedSeats.join(', ')}\nTotal Amount: ₹${amount}`);
    navigate('/events');
  };
  
  if (!event) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Event not found</h2>
        <button 
          onClick={() => navigate('/events')} 
          className="mt-4 bms-btn"
        >
          Back to Events
        </button>
      </div>
    );
  }
  
  const totalPrice = selectedSeats.length * (event.price || 500);
  
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate('/events')} 
          className="flex items-center text-orange-400 hover:text-orange-300 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Events
        </button>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <div className="text-lg mb-6">
        <div className="text-orange-400">{event.date} at {event.time}</div>
        <div>{event.venue}</div>
        <div>Price: ₹{event.price} per seat</div>
      </div>
      
      {/* Theater screen visualization */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-500/20 to-blue-300/20 h-4 rounded-t-lg mx-10"></div>
        <div className="bg-gradient-to-r from-blue-500/30 to-blue-300/30 h-2 rounded-b-lg mx-14 mb-2"></div>
        <div className="text-center text-sm text-gray-400">STAGE</div>
      </div>
      
      {/* Seat legend */}
      <div className="flex gap-4 mb-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-700 border border-gray-500 rounded-sm"></div>
          <span className="text-sm">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 border border-orange-300 rounded-sm"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500/50 border border-red-300/50 rounded-sm"></div>
          <span className="text-sm">Booked</span>
        </div>
      </div>
      
      {/* Theater seating layout */}
      <div className="bg-gray-900/50 p-6 rounded-lg mb-6">
        <h3 className="text-xl font-bold mb-4">Select Seats</h3>
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            {theaterRows.map((row) => (
              <div key={row.rowLabel} className="flex items-center mb-2">
                <div className="w-8 text-center font-bold text-gray-400">{row.rowLabel}</div>
                <div className="flex gap-2 ml-4">
                  {row.seats.map((seatId) => (
                    <button
                      key={seatId}
                      onClick={() => toggleSeat(seatId)}
                      disabled={bookedSeats.includes(seatId)}
                      className={`w-8 h-8 rounded-sm border border-gray-500 text-xs transition ${getSeatClass(seatId)}`}
                    >
                      {seatId.substring(1)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Selected seats and payment */}
      <div className="bg-gray-900/50 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="font-bold">Selected Seats:</div>
            <div className="text-lg">
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </div>
          </div>
          <div className="text-right">
            <div className="font-bold">Total:</div>
            <div className="text-2xl text-orange-400">₹{totalPrice}</div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleBooking} 
            disabled={selectedSeats.length === 0}
            className={`bms-btn ${selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Confirm Booking ₹{totalPrice}
          </button>
          <button 
            onClick={()=>navigate('/events')} 
            className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Concerts() {
  const navigate = useNavigate();
  
  const concerts = [
    {
      id: 1,
      title: "Rock Night - Bengaluru Edition",
      date: "Sat, Nov 23, 2025",
      time: "8:00 PM",
      venue: "Palace Grounds",
      price: 800,
      image: "/images/rock night.avif",
      description: "Experience the best of rock music with local and international bands.",
      type: "rock"
    },
    {
      id: 2,
      title: "Jazz Under the Stars",
      date: "Sun, Nov 30, 2025",
      time: "7:00 PM",
      venue: "Cubbon Park",
      price: 600,
      image: "/images/jazz stars.webp",
      description: "An evening of smooth jazz performances under the open sky.",
      type: "jazz"
    },
    {
      id: 3,
      title: "Classical Carnatic Evening",
      date: "Fri, Dec 6, 2025",
      time: "6:30 PM",
      venue: "Ranga Shankara",
      price: 500,
      image: "/images/carnatic evening.jpg",
      description: "Traditional Carnatic music concert featuring renowned artists.",
      type: "classical"
    },
    {
      id: 4,
      title: "Indie Folk Festival",
      date: "Sat, Dec 14, 2025",
      time: "5:00 PM",
      venue: "Wonderla",
      price: 700,
      image: "/images/folk festival.webp",
      description: "A celebration of indie folk music with artists from across India.",
      type: "folk"
    }
  ];

  const handleBookTickets = (concert) => {
    navigate(`/concert-booking/${concert.id}`, { state: { concert } });
  };

  // Image error handler
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Concerts & Music</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concerts.map(concert => (
          <div key={concert.id} className="bg-gray-900/50 rounded-xl overflow-hidden flex flex-col md:flex-row">
            <img src={concert.image} alt={concert.title} className="w-full md:w-1/3 h-48 md:h-auto object-cover" onError={handleImageError} />
            <div className="p-4 flex-1">
              <h3 className="text-xl font-semibold mb-2">{concert.title}</h3>
              <p className="text-sm opacity-80 mb-3">{concert.description}</p>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  {concert.date}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {concert.time}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {concert.venue}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-orange-400 font-bold">₹{concert.price}</span>
                <button 
                  onClick={() => handleBookTickets(concert)}
                  className="bms-btn px-4 py-1 text-sm"
                >
                  Book Tickets
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Component for concert booking
function ConcertBooking() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const concert = location.state?.concert;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  // Mock booked seats for demonstration
  const [bookedSeats] = useState(['A1', 'A2', 'B3', 'C5', 'D7']);
  
  // Generate concert venue seats (open ground style)
  const generateVenueLayout = () => {
    const sections = [
      { name: "Platinum", rows: 8, seatsPerRow: 20 },
      { name: "Gold", rows: 10, seatsPerRow: 25 },
      { name: "Silver", rows: 12, seatsPerRow: 30 }
    ];
    
    const layout = [];
    let sectionIndex = 0;
    
    sections.forEach(section => {
      const sectionRows = [];
      for (let row = 0; row < section.rows; row++) {
        const rowLabel = String.fromCharCode(80 + sectionIndex) + (row + 1); // P, Q, R for sections
        const seats = [];
        for (let seat = 1; seat <= section.seatsPerRow; seat++) {
          const seatId = `${rowLabel}-${seat}`;
          seats.push({
            id: seatId,
            label: seat,
            section: section.name
          });
        }
        sectionRows.push({
          label: rowLabel,
          seats: seats,
          section: section.name
        });
      }
      layout.push({
        name: section.name,
        rows: sectionRows
      });
      sectionIndex++;
    });
    
    return layout;
  };
  
  const venueLayout = generateVenueLayout();
  
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // Can't select booked seats
    
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(s => s !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };
  
  const getSeatClass = (seatId) => {
    if (bookedSeats.includes(seatId)) {
      return 'bg-red-500/50 cursor-not-allowed'; // Booked seat
    } else if (selectedSeats.includes(seatId)) {
      return 'bg-orange-500 border-orange-300'; // Selected seat
    } else {
      return 'bg-gray-700 hover:bg-gray-600'; // Available seat
    }
  };
  
  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    const amount = selectedSeats.length * (concert.price || 800);
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    
    // In a real app, this would make an API call to book the seats
    alert(`Booking successful!\nConcert: ${concert.title}\nSeats: ${selectedSeats.join(', ')}\nTotal Amount: ₹${amount}`);
    navigate('/concerts');
  };
  
  if (!concert) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Concert not found</h2>
        <button 
          onClick={() => navigate('/concerts')} 
          className="mt-4 bms-btn"
        >
          Back to Concerts
        </button>
      </div>
    );
  }
  
  const totalPrice = selectedSeats.length * (concert.price || 800);
  
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate('/concerts')} 
          className="flex items-center text-orange-400 hover:text-orange-300 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Concerts
        </button>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">{concert.title}</h2>
      <div className="text-lg mb-6">
        <div className="text-orange-400">{concert.date} at {concert.time}</div>
        <div>{concert.venue}</div>
        <div>Price: ₹{concert.price} per seat</div>
      </div>
      
      {/* Stage visualization */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-purple-700/30 to-purple-500/30 h-8 rounded-lg mx-32 mb-2 flex items-center justify-center">
          <span className="text-sm font-bold">STAGE</span>
        </div>
        <div className="text-center text-sm text-gray-400 mb-6">PERFORMERS AREA</div>
      </div>
      
      {/* Seat legend */}
      <div className="flex gap-4 mb-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-700 border border-gray-500 rounded-sm"></div>
          <span className="text-sm">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 border border-orange-300 rounded-sm"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500/50 border border-red-300/50 rounded-sm"></div>
          <span className="text-sm">Booked</span>
        </div>
      </div>
      
      {/* Venue seating layout */}
      <div className="bg-gray-900/50 p-6 rounded-lg mb-6">
        <h3 className="text-xl font-bold mb-4">Select Seats</h3>
        
        {venueLayout.map((section, index) => (
          <div key={index} className="mb-8">
            <h4 className="text-lg font-semibold mb-3 text-orange-400">{section.name} Section</h4>
            <div className="overflow-x-auto pb-4">
              <div className="inline-block min-w-full">
                {section.rows.map((row) => (
                  <div key={row.label} className="flex items-center mb-2">
                    <div className="w-12 text-center font-bold text-gray-400 text-sm">{row.label}</div>
                    <div className="flex gap-1 ml-2">
                      {row.seats.map((seat) => (
                        <button
                          key={seat.id}
                          onClick={() => toggleSeat(seat.id)}
                          disabled={bookedSeats.includes(seat.id)}
                          className={`w-8 h-8 rounded-sm border border-gray-500 text-xs transition ${getSeatClass(seat.id)}`}
                          title={`${seat.section} - Row ${row.label} - Seat ${seat.label}`}
                        >
                          {seat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Selected seats and payment */}
      <div className="bg-gray-900/50 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="font-bold">Selected Seats:</div>
            <div className="text-lg">
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </div>
          </div>
          <div className="text-right">
            <div className="font-bold">Total:</div>
            <div className="text-2xl text-orange-400">₹{totalPrice}</div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleBooking} 
            disabled={selectedSeats.length === 0}
            className={`bms-btn ${selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Confirm Booking ₹{totalPrice}
          </button>
          <button 
            onClick={()=>navigate('/concerts')} 
            className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Sports() {
  const sportsEvents = [
    {
      id: 1,
      title: "Bengaluru FC vs Mumbai City FC",
      sport: "Football",
      date: "Sun, Nov 24, 2025",
      time: "7:30 PM",
      venue: "Sree Kanteerava Stadium",
      price: 500, // Base price per seat
      image: "/images/football match.jpg",
      description: "ISL match between two top teams in Indian football.",
      // Stadium layout configuration
      layout: {
        sections: [
          { name: "North Stand", rows: 8, seatsPerRow: 20 },
          { name: "South Stand", rows: 8, seatsPerRow: 20 },
          { name: "East Stand", rows: 6, seatsPerRow: 15 },
          { name: "West Stand", rows: 6, seatsPerRow: 15 },
          { name: "VIP Box", rows: 4, seatsPerRow: 8 }
        ]
      }
    },
    {
      id: 2,
      title: "Karnataka Ranji Trophy Match",
      sport: "Cricket",
      date: "Sat, Nov 30, 2025",
      time: "10:00 AM",
      venue: "M. Chinnaswamy Stadium",
      price: 400,
      image: "/images/cricket match.avif",
      description: "Domestic cricket tournament featuring Karnataka team.",
      // Stadium layout configuration
      layout: {
        sections: [
          { name: "Pavilion End", rows: 10, seatsPerRow: 25 },
          { name: "Chikkapet End", rows: 10, seatsPerRow: 25 },
          { name: "Mekhri Circle", rows: 8, seatsPerRow: 20 },
          { name: "Bandstand", rows: 6, seatsPerRow: 15 },
          { name: "Corporate Box", rows: 5, seatsPerRow: 6 }
        ]
      }
    },
    {
      id: 3,
      title: "Badminton Premier League",
      sport: "Badminton",
      date: "Fri, Dec 6, 2025",
      time: "6:00 PM",
      venue: "Kanteerava Indoor Stadium",
      price: 600,
      image: "/images/badminton.jpg",
      description: "Exciting badminton matches featuring top players.",
      // Smaller venue layout
      layout: {
        sections: [
          { name: "Main Stand", rows: 6, seatsPerRow: 20 },
          { name: "Side Stands", rows: 5, seatsPerRow: 15 },
          { name: "Upper Tier", rows: 4, seatsPerRow: 12 },
          { name: "Courtside Seats", rows: 3, seatsPerRow: 8 }
        ]
      }
    }
  ];

  const navigate = useNavigate();

  const handleBookNow = (event) => {
    // Navigate to a sports-specific booking page
    navigate(`/sports-booking/${event.id}`, { state: { event } });
  };

  // Image error handler
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Sports Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sportsEvents.map(event => (
          <div key={event.id} className="bg-gray-900/50 rounded-xl overflow-hidden transition-transform hover:scale-[1.02]">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-48 object-cover" 
              onError={handleImageError}
            />
            <div className="p-4">
              <div className="text-orange-400 text-sm font-bold">{event.sport}</div>
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-sm opacity-80 mb-3">{event.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  {event.date}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {event.time}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {event.venue}
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-orange-400 font-bold">From ₹{event.price}</span>
                <button 
                  onClick={() => handleBookNow(event)}
                  className="bms-btn px-4 py-1 text-sm"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// New component for sports booking with stadium layout
function SportsBooking() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const event = location.state?.event;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  // Mock booked seats for demonstration
  const [bookedSeats] = useState(['A1', 'A2', 'B3', 'C5', 'D7']);
  
  // Generate stadium seating layout based on event configuration
  const generateStadiumLayout = () => {
    if (!event || !event.layout) return [];
    
    const layout = [];
    let seatCounter = 1;
    
    event.layout.sections.forEach((section, sectionIndex) => {
      const sectionRows = [];
      for (let row = 0; row < section.rows; row++) {
        const rowLabel = String.fromCharCode(65 + sectionIndex) + (row + 1);
        const seats = [];
        for (let seat = 1; seat <= section.seatsPerRow; seat++) {
          const seatId = `${rowLabel}-${seat}`;
          seats.push({
            id: seatId,
            label: seat,
            section: section.name
          });
        }
        sectionRows.push({
          label: rowLabel,
          seats: seats,
          section: section.name
        });
      }
      layout.push({
        name: section.name,
        rows: sectionRows
      });
    });
    
    return layout;
  };
  
  const stadiumLayout = generateStadiumLayout();
  
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // Can't select booked seats
    
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(s => s !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };
  
  const getSeatClass = (seatId) => {
    if (bookedSeats.includes(seatId)) {
      return 'bg-red-500/50 cursor-not-allowed'; // Booked seat
    } else if (selectedSeats.includes(seatId)) {
      return 'bg-orange-500 border-orange-300'; // Selected seat
    } else {
      return 'bg-gray-700 hover:bg-gray-600'; // Available seat
    }
  };
  
  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    const amount = selectedSeats.length * (event.price || 500);
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    
    // In a real app, this would make an API call to book the seats
    alert(`Booking successful!\nEvent: ${event.title}\nSeats: ${selectedSeats.join(', ')}\nTotal Amount: ₹${amount}`);
    navigate('/sports');
  };
  
  if (!event) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Event not found</h2>
        <button 
          onClick={() => navigate('/sports')} 
          className="mt-4 bms-btn"
        >
          Back to Sports
        </button>
      </div>
    );
  }
  
  const totalPrice = selectedSeats.length * (event.price || 500);
  
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate('/sports')} 
          className="flex items-center text-orange-400 hover:text-orange-300 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Sports
        </button>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <div className="text-lg mb-6">
        <div className="text-orange-400">{event.date} at {event.time}</div>
        <div>{event.venue}</div>
        <div>Price: ₹{event.price} per seat</div>
      </div>
      
      {/* Stadium visualization */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-green-700/30 to-green-500/30 h-6 rounded-lg mx-20 mb-2 flex items-center justify-center">
          <span className="text-sm font-bold">FIELD / COURT</span>
        </div>
        <div className="text-center text-sm text-gray-400 mb-6">PLAYING AREA</div>
      </div>
      
      {/* Seat legend */}
      <div className="flex gap-4 mb-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-700 border border-gray-500 rounded-sm"></div>
          <span className="text-sm">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 border border-orange-300 rounded-sm"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500/50 border border-red-300/50 rounded-sm"></div>
          <span className="text-sm">Booked</span>
        </div>
      </div>
      
      {/* Stadium seating layout */}
      <div className="bg-gray-900/50 p-6 rounded-lg mb-6">
        <h3 className="text-xl font-bold mb-4">Select Seats</h3>
        
        {stadiumLayout.map((section, index) => (
          <div key={index} className="mb-8">
            <h4 className="text-lg font-semibold mb-3 text-orange-400">{section.name}</h4>
            <div className="overflow-x-auto pb-4">
              <div className="inline-block min-w-full">
                {section.rows.map((row) => (
                  <div key={row.label} className="flex items-center mb-2">
                    <div className="w-12 text-center font-bold text-gray-400 text-sm">{row.label}</div>
                    <div className="flex gap-1 ml-2">
                      {row.seats.map((seat) => (
                        <button
                          key={seat.id}
                          onClick={() => toggleSeat(seat.id)}
                          disabled={bookedSeats.includes(seat.id)}
                          className={`w-8 h-8 rounded-sm border border-gray-500 text-xs transition ${getSeatClass(seat.id)}`}
                          title={`${seat.section} - Row ${row.label} - Seat ${seat.label}`}
                        >
                          {seat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Selected seats and payment */}
      <div className="bg-gray-900/50 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="font-bold">Selected Seats:</div>
            <div className="text-lg">
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </div>
          </div>
          <div className="text-right">
            <div className="font-bold">Total:</div>
            <div className="text-2xl text-orange-400">₹{totalPrice}</div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleBooking} 
            disabled={selectedSeats.length === 0}
            className={`bms-btn ${selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Confirm Booking ₹{totalPrice}
          </button>
          <button 
            onClick={()=>navigate('/sports')} 
            className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About Bengaluru Show - Kannada Hub</h1>
      
      <div className="bg-gray-900/50 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <p className="mb-4">
          Bengaluru Show - Kannada Hub is your premier destination for entertainment in Karnataka's capital city. 
          We are passionate about bringing the best of Kannada cinema and entertainment directly to the heart of Bengaluru. 
          From the latest blockbuster releases to classic films, comedy shows, concerts, and sports events, we've got you covered.
        </p>
        <p className="mb-4">
          Our platform was created with a deep love for Kannada culture and a commitment to supporting local talent. 
          We work closely with theaters, event organizers, and artists across Bengaluru to bring you the most 
          authentic and exciting entertainment experiences right in your neighborhood.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-900/50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-3">Our Mission</h3>
          <p>
            To celebrate and promote Kannada entertainment by providing a seamless platform for discovering and booking 
            tickets to movies, events, and shows across Bengaluru.
          </p>
        </div>
        
        <div className="bg-gray-900/50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-3">Why Bengaluru Show?</h3>
          <p>
            We understand the unique taste of Bengaluru's audience. Our curated selection of Kannada entertainment 
            ensures you never miss out on the best local content, from traditional theater to contemporary cinema.
          </p>
        </div>
      </div>
      
      <div className="bg-gray-900/50 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Exclusive previews and early bird bookings for Kannada movies</li>
          <li>Curated events showcasing local talent and culture</li>
          <li>Special discounts and offers for Bengaluru residents</li>
          <li>Easy booking process with multiple payment options</li>
          <li>Regular updates on upcoming Kannada releases and events</li>
        </ul>
      </div>
      
      <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 border border-orange-500/30">
        <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
        <p className="mb-4">
          Become part of the growing Bengaluru Show community and stay connected with the latest in Kannada entertainment. 
          Sign up today to receive exclusive updates, special offers, and early access to bookings.
        </p>
        <div className="flex gap-3">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none"
          />
          <button className="bms-btn">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };
  
  return (
    <nav className="flex items-center justify-between p-4 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
      <Link to="/home" className="flex items-center gap-3">
        <div className="text-2xl font-bold" style={{color:'#f97316'}}>Bengaluru Show</div>
        <div className="text-sm opacity-70">Kannada Hub</div>
      </Link>
      
      <div className="hidden md:flex items-center gap-6">
        <Link to="/home" className="hover:text-orange-400 transition">Movies</Link>
        <Link to="/events" className="hover:text-orange-400 transition">Events</Link>
        <Link to="/concerts" className="hover:text-orange-400 transition">Concerts</Link>
        <Link to="/sports" className="hover:text-orange-400 transition">Sports</Link>
        <Link to="/about" className="hover:text-orange-400 transition">About</Link>
      </div>
      
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-3">
            <span>Welcome, {user.name}</span>
            <button 
              onClick={handleLogout}
              className="px-3 py-1 border border-gray-600 rounded hover:bg-gray-800 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="bms-btn">Login / Signup</Link>
        )}
      </div>
    </nav>
  );
}

function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<CoverPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event-booking/:id" element={<EventBooking />} />
          <Route path="/concerts" element={<Concerts />} />
          <Route path="/concert-booking/:id" element={<ConcertBooking />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/sports-booking/:id" element={<SportsBooking />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);