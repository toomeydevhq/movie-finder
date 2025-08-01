import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import FilterBar from '../components/FilterBar';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [originalMovies, setOriginalMovies] = useState([]);

  const handleSetMovies = (data) => {
    setOriginalMovies(data);
    setMovies(data);
    localStorage.setItem('lastSearchResults', JSON.stringify(data));
  };

  useEffect(() => {
    const cached = localStorage.getItem('lastSearchResults');
    if (cached) {
      const parsed = JSON.parse(cached);
      setOriginalMovies(parsed);
      setMovies(parsed);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white px-4 pb-10">
      <header className="py-6 text-center">
        <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 drop-shadow-lg">🎬 Movie Finder</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Search your favorite movies. Judge them silently.</p>
      </header>

      <SearchBar setMovies={handleSetMovies} />

      {originalMovies.length > 0 && (
        <FilterBar originalMovies={originalMovies} setMovies={setMovies} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
