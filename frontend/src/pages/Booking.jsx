import React from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Booking(){
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const showIndex = location.state?.showIndex ?? 0;
  const handleMockPay = async () => {
    // This is a mock payment flow. In real app integrate Razorpay/Stripe and verify on backend.
    const seats = ['A1','A2'];
    const amount = 360;
    const token = localStorage.getItem('token');
    try{
      const res = await axios.post('http://localhost:5000/api/bookings', { movieId: id, showIndex, seats, amount }, { headers: { Authorization: 'Bearer '+token } });
      alert('Booking successful! Booking id: ' + res.data.booking._id);
      navigate('/');
    }catch(e){
      alert('Please login first or check server.');
      navigate('/login');
    }
  };
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Select Seats — (mock UI)</h2>
      <div className="mt-4">
        <div className="bg-white/5 p-4 rounded">
          <div className="grid grid-cols-8 gap-2">
            {Array.from({length:8}).map((_,r)=>(
              <div key={r} className="col-span-1 flex flex-col gap-2">
                {['1','2','3','4'].map(c=>(
                  <button key={c} className="p-2 bg-white/5 rounded"> {String.fromCharCode(65+r)}{c} </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button onClick={handleMockPay} className="bms-btn">Pay ₹360</button>
          <button onClick={()=>navigate(-1)} className="px-3 py-2 border rounded">Cancel</button>
        </div>
      </div>
    </div>
  );
}
