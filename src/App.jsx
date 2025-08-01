import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';
import Home from './pages/Home';
import FavoritesPage from './pages/FavoritesPage';
import MovieDetail from './pages/MovieDetail';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <BrowserRouter>
        <nav className="bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white py-4 px-6 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
            MovieFinder
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/favorites" className="text-sm font-medium hover:underline">Favorites</Link>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-lg bg-gray-300 dark:bg-gray-700 px-2 py-1 rounded"
              title="Toggle Theme"
            >
              {darkMode ? <FaMoon /> : <FaSun />}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
