import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CoverPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Automatically navigate to home page after 3 seconds
    const timer = setTimeout(() => {
      navigate('/home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-900 via-black to-gray-900">
      <div className="text-center p-8 rounded-2xl bg-black/50 backdrop-blur-sm border border-red-900/50">
        <div className="mb-6">
          <div className="text-5xl md:text-7xl font-bold mb-4" style={{ color: '#f97316' }}>
            Bengaluru Show
          </div>
          <div className="text-2xl md:text-3xl font-semibold text-white">
            Kannada Hub
          </div>
        </div>
        <div className="mt-8">
          <div className="inline-block">
            <div className="text-white text-xl animate-pulse">
              Welcome Back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}