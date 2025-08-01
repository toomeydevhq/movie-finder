import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(
          `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}&plot=full`
        );

        if (res.data.Response === 'True') {
          setMovie(res.data);
        } else {
          setError('Movie not found.');
        }
      } catch (err) {
        setError('Failed to fetch movie details.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <div className="text-center text-white mt-10">Loading movie info...</div>;
  }

  if (error) {
    return <div className="text-center text-red-400 mt-10">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-4 py-8">
      <Link to="/" className="text-indigo-400 hover:underline mb-4 inline-block">← Back to Home</Link>

      <div className="flex flex-col md:flex-row items-start gap-6 max-w-5xl mx-auto">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-full md:w-64 rounded-xl shadow"
        />

        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.Title} <span className="text-sm text-gray-400">({movie.Year})</span></h1>
          <p className="text-gray-400 italic mb-4">{movie.Genre} | {movie.Runtime} | {movie.Rated}</p>
          <p className="mb-4">{movie.Plot}</p>

          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Writer:</strong> {movie.Writer}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Language:</strong> {movie.Language}</p>
          <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>

          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.Title)}+trailer`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
          >
            Watch Trailer 🎥
          </a>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
