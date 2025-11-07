import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Booking from './pages/Booking';
import LoginSignup from './pages/LoginSignup';

function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="flex items-center justify-between p-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-2xl font-bold" style={{color:'#f97316'}}>BookMyShow</div>
            <div className="text-sm opacity-70">Kannada Hub</div>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="bms-btn">Login / Signup</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/login" element={<LoginSignup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
