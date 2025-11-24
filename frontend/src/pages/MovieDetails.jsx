import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

export default function MovieDetails(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  useEffect(()=>{ axios.get('http://localhost:5000/api/movies/'+id).then(r=>setMovie(r.data)).catch(()=>{}); },[id]);
  if(!movie) return <div className="p-6">Loading...</div>;
  return (
    <div className="p-6">
      <div className="flex gap-6 flex-col md:flex-row">
        <img src={movie.poster} alt={movie.title} className="w-full md:w-64 poster rounded-lg" onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
        }} />
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <div className="mt-2 opacity-80">{movie.genre} • {movie.language} • {movie.duration}</div>
          <div className="mt-1 text-orange-400 font-bold">{movie.rating}/10</div>
          
          {movie.director && (
            <div className="mt-3">
              <span className="font-semibold">Director:</span> {movie.director}
            </div>
          )}
          
          {movie.cast && movie.cast.length > 0 && (
            <div className="mt-3">
              <span className="font-semibold">Cast:</span> {movie.cast.join(', ')}
            </div>
          )}
          
          <p className="mt-4">{movie.description}</p>
          <div className="mt-6">
            <h3 className="font-semibold text-xl mb-3">Available Shows</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {movie.shows.map((s,i)=>(
                <Link 
                  to={'/booking/'+id} 
                  state={{ showIndex: i, movie: movie }} 
                  key={i} 
                  className="p-3 border border-gray-700 rounded hover:bg-gray-800/50 transition"
                >
                  <div className="font-bold">{s.screenName}</div>
                  <div className="flex justify-between mt-1">
                    <span>{s.time}</span>
                    <span className="text-orange-400">₹{s.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}