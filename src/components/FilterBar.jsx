import React, { useState, useEffect } from 'react';

const FilterBar = ({ originalMovies, setMovies }) => {
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Extract all genres from the originalMovies list
  const genres = ['All', ...new Set(originalMovies.flatMap(m =>
    m.Genre ? m.Genre.split(', ').filter(Boolean) : []
  ))];

  useEffect(() => {
    let filtered = [...originalMovies];

    if (year) {
      filtered = filtered.filter(movie => movie.Year === year);
    }

    if (genre !== 'All') {
      filtered = filtered.filter(movie =>
        movie.Genre?.includes(genre)
      );
    }

    if (sortBy === 'title') {
      filtered.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortBy === 'year') {
      filtered.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }

    setMovies(filtered);
  }, [year, genre, sortBy]);

  return (
    <div className="flex flex-col md:flex-row gap-4 mt-4 items-center justify-center">
      <input
        type="text"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Filter by year"
        className="px-3 py-2 rounded-md bg-white text-black w-40"
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="px-3 py-2 rounded-md bg-white text-black w-40"
      >
        {genres.map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="px-3 py-2 rounded-md bg-white text-black w-40"
      >
        <option value="default">Sort By</option>
        <option value="title">Title (A-Z)</option>
        <option value="year">Year (Newest)</option>
      </select>
    </div>
  );
};

export default FilterBar;
