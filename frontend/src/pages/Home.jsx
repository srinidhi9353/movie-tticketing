import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Home(){
  const [movies, setMovies] = useState([]);
  
  useEffect(()=>{
    axios.get('http://localhost:5000/api/movies')
      .then(r=>setMovies(r.data))
      .catch(()=>{});
  },[]);
  
  // Fallback image handler
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
  };
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Now Showing — Kannada</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {movies.map(m=>(
          <div key={m._id} className="movie-card">
            <img 
              src={m.poster} 
              alt={m.title} 
              className="poster w-full h-64 object-cover" 
              onError={handleImageError}
            />
            <div className="mt-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{m.title}</h3>
                  <div className="text-sm opacity-70">{m.genre} • {m.duration}</div>
                </div>
                <div className="text-lg font-bold">{m.rating}/10</div>
              </div>
              <p className="mt-2 text-sm opacity-80">{m.description.slice(0,140)}...</p>
              <div className="mt-3 flex gap-2">
                <Link to={'/movie/'+m._id} className="bms-btn">Book Tickets</Link>
                <a href={m.poster} target="_blank" rel="noreferrer" className="px-3 py-2 border rounded ml-auto">Poster</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}