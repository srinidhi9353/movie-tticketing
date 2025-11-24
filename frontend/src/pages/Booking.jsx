import React, { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Booking(){
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const showIndex = location.state?.showIndex ?? 0;
  const movie = location.state?.movie;
  const show = movie?.shows[showIndex];
  
  // Create a theater layout with rows and seats
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats] = useState(['A1', 'A2', 'B3', 'C5']); // Mock booked seats
  
  // Generate theater seats (10 rows A-J, 12 seats per row)
  const generateSeats = () => {
    const rows = [];
    for (let i = 0; i < 10; i++) {
      const rowLabel = String.fromCharCode(65 + i); // A, B, C, ...
      const seats = [];
      for (let j = 1; j <= 12; j++) {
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
  
  const handleMockPay = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    const amount = selectedSeats.length * (show?.price || 200);
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    
    try{
      const res = await axios.post('http://localhost:5000/api/bookings', { 
        movieId: id, 
        showIndex, 
        seats: selectedSeats, 
        amount 
      }, { 
        headers: { Authorization: 'Bearer '+token } 
      });
      alert(`Booking successful! Booking ID: ${res.data.booking._id}\nAmount: ₹${amount}`);
      navigate('/');
    }catch(e){
      if (e.response?.status === 401) {
        alert('Please login first');
        navigate('/login');
      } else {
        alert('Booking failed: ' + (e.response?.data?.message || e.message));
      }
    }
  };
  
  if (!movie || !show) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Movie or show not found</h2>
        <button 
          onClick={() => navigate('/')} 
          className="mt-4 bms-btn"
        >
          Back to Home
        </button>
      </div>
    );
  }
  
  const totalPrice = selectedSeats.length * (show.price || 200);
  
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
      <div className="text-lg mb-6">
        <div>{show.screenName}</div>
        <div className="text-orange-400">{show.time} • ₹{show.price}/seat</div>
      </div>
      
      {/* Theater screen visualization */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-orange-500/20 to-orange-300/20 h-4 rounded-t-lg mx-10"></div>
        <div className="bg-gradient-to-r from-orange-500/30 to-orange-300/30 h-2 rounded-b-lg mx-14 mb-2"></div>
        <div className="text-center text-sm text-gray-400">SCREEN THIS WAY</div>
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
            onClick={handleMockPay} 
            disabled={selectedSeats.length === 0}
            className={`bms-btn ${selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Pay ₹{totalPrice}
          </button>
          <button 
            onClick={()=>navigate(-1)} 
            className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}