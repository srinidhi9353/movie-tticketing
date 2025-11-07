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
      <div className="flex gap-6">
        <img src={movie.poster} alt={movie.title} className="w-64 poster" />
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <div className="mt-2 opacity-80">{movie.genre} • {movie.language} • {movie.duration}</div>
          <p className="mt-4">{movie.description}</p>
          <div className="mt-6">
            <h3 className="font-semibold">Shows</h3>
            <div className="mt-2 flex gap-3">
              {movie.shows.map((s,i)=>(
                <Link to={'/booking/'+id} state={{ showIndex: i }} key={i} className="px-3 py-2 border rounded">{s.screenName} • {s.time} • ₹{s.price}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
