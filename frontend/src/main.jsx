import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Booking from './pages/Booking';
import LoginSignup from './pages/LoginSignup';

// New components for the additional sections
function Events() {
  const comedyShows = [
    {
      id: 1,
      title: "Laugh Out Loud Comedy Night",
      date: "Sat, Nov 30, 2025",
      time: "8:00 PM",
      venue: "PVR Orion Mall",
      price: "₹500 - ₹1500",
      image: "https://images.unsplash.com/photo-1535855403129-054948f4e3bf?w=400&h=300&fit=crop",
      description: "An evening of hilarious stand-up comedy featuring top comedians from across India."
    },
    {
      id: 2,
      title: "Bengaluru Comedy Club Special",
      date: "Fri, Dec 6, 2025",
      time: "7:30 PM",
      venue: "Jungle Lodges & Resorts",
      price: "₹400 - ₹1200",
      image: "https://images.unsplash.com/photo-1515169067868-52b3b3f8e9d4?w=400&h=300&fit=crop",
      description: "Weekly comedy show featuring local and national comedians in an intimate setting."
    },
    {
      id: 3,
      title: "Kannada Comedy Night",
      date: "Sun, Dec 15, 2025",
      time: "6:00 PM",
      venue: "Rabindra Kalakshetra",
      price: "₹300 - ₹1000",
      image: "https://images.unsplash.com/photo-1511795409906-5a152b4a0a82?w=400&h=300&fit=crop",
      description: "Celebrating Kannada humor with local comedians performing in the local language."
    }
  ];

  const otherShows = [
    {
      id: 4,
      title: "Magic Show - Mystical Wonders",
      date: "Sat, Nov 23, 2025",
      time: "5:00 PM",
      venue: "Phoenix Marketcity",
      price: "₹400 - ₹1200",
      image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?w=400&h=300&fit=crop",
      description: "Experience mind-blowing magic tricks and illusions by renowned magicians."
    },
    {
      id: 5,
      title: "Theater Play - Love in the Time of Cholera",
      date: "Sun, Dec 1, 2025",
      time: "7:00 PM",
      venue: "Ranga Shankara",
      price: "₹300 - ₹1500",
      image: "https://images.unsplash.com/photo-1507924538820-ede94a04019d?w=400&h=300&fit=crop",
      description: "A classic theatrical performance based on Gabriel Garcia Marquez's masterpiece."
    }
  ];

  const handleBookNow = (event) => {
    alert(`Booking for "${event.title}" will be available soon!`);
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
                  <span className="text-orange-400 font-bold">{show.price}</span>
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
                  <span className="text-orange-400 font-bold">{show.price}</span>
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

function Concerts() {
  const concerts = [
    {
      id: 1,
      title: "Rock Night - Bengaluru Edition",
      date: "Sat, Nov 23, 2025",
      time: "8:00 PM",
      venue: "Palace Grounds",
      price: "₹800 - ₹3000",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop",
      description: "Experience the best of rock music with local and international bands."
    },
    {
      id: 2,
      title: "Jazz Under the Stars",
      date: "Sun, Nov 30, 2025",
      time: "7:00 PM",
      venue: "Cubbon Park",
      price: "₹600 - ₹2000",
      image: "https://images.unsplash.com/photo-1514320291841-38b32f1d6d4f?w=400&h=300&fit=crop",
      description: "An evening of smooth jazz performances under the open sky."
    },
    {
      id: 3,
      title: "Classical Carnatic Evening",
      date: "Fri, Dec 6, 2025",
      time: "6:30 PM",
      venue: "Ranga Shankara",
      price: "₹500 - ₹2500",
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=300&fit=crop",
      description: "Traditional Carnatic music concert featuring renowned artists."
    },
    {
      id: 4,
      title: "Indie Folk Festival",
      date: "Sat, Dec 14, 2025",
      time: "5:00 PM",
      venue: "Wonderla",
      price: "₹700 - ₹2500",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop",
      description: "A celebration of indie folk music with artists from across India."
    }
  ];

  const handleBookTickets = (concert) => {
    alert(`Booking for "${concert.title}" will be available soon!`);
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
            <img 
              src={concert.image} 
              alt={concert.title} 
              className="w-full md:w-1/3 h-48 md:h-auto object-cover" 
              onError={handleImageError}
            />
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
                <span className="text-orange-400 font-bold">{concert.price}</span>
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

function Sports() {
  const sportsEvents = [
    {
      id: 1,
      title: "Bengaluru FC vs Mumbai City FC",
      sport: "Football",
      date: "Sun, Nov 24, 2025",
      time: "7:30 PM",
      venue: "Sree Kanteerava Stadium",
      price: "₹300 - ₹2500",
      image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=400&h=300&fit=crop",
      description: "ISL match between two top teams in Indian football."
    },
    {
      id: 2,
      title: "Karnataka Ranji Trophy Match",
      sport: "Cricket",
      date: "Sat, Nov 30, 2025",
      time: "10:00 AM",
      venue: "M. Chinnaswamy Stadium",
      price: "₹200 - ₹1500",
      image: "https://images.unsplash.com/photo-1531415074968-036ba6e0981d?w=400&h=300&fit=crop",
      description: "Domestic cricket tournament featuring Karnataka team."
    },
    {
      id: 3,
      title: "Badminton Premier League",
      sport: "Badminton",
      date: "Fri, Dec 6, 2025",
      time: "6:00 PM",
      venue: "Kanteerava Indoor Stadium",
      price: "₹400 - ₹2000",
      image: "https://images.unsplash.com/photo-1534104899337-7f3b8d9b6c2e?w=400&h=300&fit=crop",
      description: "Exciting badminton matches featuring top players."
    }
  ];

  const handleBookNow = (event) => {
    alert(`Booking for "${event.title}" will be available soon!`);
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
                <span className="text-orange-400 font-bold">{event.price}</span>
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

function About() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About BookMyShow Kannada Hub</h1>
      
      <div className="bg-gray-900/50 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <p className="mb-4">
          BookMyShow Kannada Hub is your premier destination for entertainment in Karnataka. We are passionate about 
          bringing the best of Kannada cinema and entertainment to your fingertips. From the latest blockbuster releases 
          to classic films, comedy shows, concerts, and sports events, we've got you covered.
        </p>
        <p className="mb-4">
          Our platform was created with a deep love for Kannada culture and a commitment to supporting local talent. 
          We work closely with theaters, event organizers, and artists across Karnataka to bring you the most 
          authentic and exciting entertainment experiences.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-900/50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-3">Our Mission</h3>
          <p>
            To celebrate and promote Kannada entertainment by providing a seamless platform for discovering and booking 
            tickets to movies, events, and shows across Karnataka.
          </p>
        </div>
        
        <div className="bg-gray-900/50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-3">What We Offer</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Movie tickets for all Kannada releases</li>
            <li>Comedy shows and live events</li>
            <li>Concerts featuring local and national artists</li>
            <li>Sports events and tournaments</li>
            <li>Easy booking with secure payment options</li>
          </ul>
        </div>
      </div>
      
      <div className="bg-gray-900/50 rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <div className="text-3xl mb-2">🎬</div>
            <h4 className="font-bold mb-2">Local Focus</h4>
            <p className="text-sm">Dedicated to Kannada entertainment and culture</p>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl mb-2">📱</div>
            <h4 className="font-bold mb-2">Easy Booking</h4>
            <p className="text-sm">Simple and secure ticket booking process</p>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl mb-2">🎭</div>
            <h4 className="font-bold mb-2">Diverse Events</h4>
            <p className="text-sm">Movies, comedy, concerts, and sports all in one place</p>
          </div>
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
      <Link to="/" className="flex items-center gap-3">
        <div className="text-2xl font-bold" style={{color:'#f97316'}}>BookMyShow</div>
        <div className="text-sm opacity-70">Kannada Hub</div>
      </Link>
      
      <div className="hidden md:flex items-center gap-6">
        <Link to="/" className="hover:text-orange-400 transition">Movies</Link>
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
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/events" element={<Events />} />
          <Route path="/concerts" element={<Concerts />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);