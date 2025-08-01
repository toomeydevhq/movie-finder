import React, { useState } from 'react';
import axios from 'axios';

const SearchBar = ({ setMovies }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setMovies([]);

    if (!query.trim()) {
      setErrorMsg('Please enter a movie title.');
      return;
    }

    if (!import.meta.env.VITE_OMDB_API_KEY) {
      setErrorMsg('Missing API key. Please check your .env file.');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${encodeURIComponent(query)}`
      );

      if (res.data.Response === 'True') {
        setMovies(res.data.Search);
      } else {
        setErrorMsg('No results found. Try something else.');
      }
    } catch (error) {
      console.error('Search failed:', error);
      setErrorMsg('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-2 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-lg font-semibold text-white transition duration-200"
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {loading && (
        <div className="flex justify-center mt-4">
          <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {errorMsg && (
        <p className="mt-4 text-center text-red-400 font-medium">{errorMsg}</p>
      )}
    </div>
  );
};

export default SearchBar;
