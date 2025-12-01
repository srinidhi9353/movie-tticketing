import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Home(){
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(()=>{
    axios.get('http://localhost:5000/api/movies')
      .then(r=> {
        setMovies(r.data);
        setFilteredMovies(r.data);
      })
      .catch(()=>{});
  },[]);
  
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredMovies(movies);
    } else {
      const filtered = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.language.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMovies(filtered);
    }
  }, [searchTerm, movies]);
  
  // Fallback image handler
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
  };
  
  // Sample offers and ads
  const offers = [
    {
      id: 1,
      title: "Weekend Special - 20% Off",
      description: "Get 20% discount on all weekend shows",
      validity: "Valid till Dec 31, 2025"
    },
    {
      id: 2,
      title: "Family Pack Deal",
      description: "Book 4 tickets, get 1 free for select shows",
      validity: "Limited period offer"
    }
  ];
  
  const ads = [
    {
      id: 1,
      title: "Upcoming Kannada Releases",
      description: "Stay tuned for exciting new releases this month",
      image: "/images/upcoming releases.webp"
    },
    {
      id: 2,
      title: "New Year Celebration",
      description: "Special shows and events for New Year 2026",
      image: "/images/new year.webp"
    }
  ];
  
  return (
    <div className="p-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search movies by title, genre, or language..."
            className="w-full p-4 pr-12 rounded-xl bg-gray-900/50 border border-gray-700 focus:border-orange-500 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Offers Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Special Offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {offers.map(offer => (
            <div key={offer.id} className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 p-4 rounded-xl border border-orange-500/30">
              <h3 className="text-xl font-bold text-orange-400">{offer.title}</h3>
              <p className="mt-2">{offer.description}</p>
              <div className="mt-3 text-sm opacity-80">{offer.validity}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Ads Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Latest Updates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ads.map(ad => (
            <div key={ad.id} className="bg-gray-900/50 rounded-xl overflow-hidden flex flex-col md:flex-row">
              <img 
                src={ad.image} 
                alt={ad.title} 
                className="w-full md:w-1/3 h-32 object-cover" 
                onError={handleImageError}
              />
              <div className="p-4 flex-1">
                <h3 className="text-xl font-bold">{ad.title}</h3>
                <p className="mt-2 text-sm opacity-80">{ad.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Movies Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-6">Now Showing — Kannada</h1>
        {filteredMovies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl">No movies found matching your search criteria.</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-4 bms-btn"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMovies.map(m=>(
              <div key={m._id} className="movie-card bg-gray-900/50 rounded-xl overflow-hidden transition-transform hover:scale-[1.02]">
                <img 
                  src={m.poster} 
                  alt={m.title} 
                  className="poster w-full h-64 object-cover" 
                  onError={handleImageError}
                />
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold">{m.title}</h3>
                      <div className="text-sm opacity-70 mt-1">{m.genre} • {m.duration}</div>
                    </div>
                    <div className="text-lg font-bold text-orange-400">{m.rating}/10</div>
                  </div>
                  <p className="mt-3 text-sm opacity-80 line-clamp-2">{m.description}</p>
                  <div className="mt-4 flex gap-2">
                    <Link to={'/movie/'+m._id} className="bms-btn flex-1 text-center">View Details</Link>
                    <a href={m.poster} target="_blank" rel="noreferrer" className="px-3 py-2 border border-gray-600 rounded hover:bg-gray-800 transition">Poster</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}