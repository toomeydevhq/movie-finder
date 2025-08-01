import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(saved);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter(movie => movie.imdbID !== id);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white px-4 py-8">
      <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline inline-block mb-4">
        ← Back to Home
      </Link>

      <h1 className="text-3xl font-bold mb-4">⭐ Your Favorite Movies</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No favorites yet. Try having opinions.</p>
      ) : (
        <>
          <button
            onClick={() => {
              localStorage.removeItem('favorites');
              setFavorites([]);
            }}
            className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-md mb-4"
          >
            Clear All Favorites
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} onRemove={removeFavorite} isFavorite />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FavoritesPage;
