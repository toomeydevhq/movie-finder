import { Link } from 'react-router-dom';

const MovieCard = ({ movie, isFavorite = false, onRemove }) => {
  const handleAddFavorite = () => {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const alreadyExists = favorites.find((m) => m.imdbID === movie.imdbID);

    if (!alreadyExists) {
      favorites.push(movie);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      alert(`"${movie.Title}" added to favorites`);
    } else {
      alert(`"${movie.Title}" is already in favorites`);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-full h-80 object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={`/movie/${movie.imdbID}`}>
          <h2 className="text-lg font-semibold text-white truncate">{movie.Title}</h2>
        </Link>
        <p className="text-sm text-gray-400">{movie.Year}</p>
        <div className="mt-2">
          {!isFavorite ? (
            <button
              onClick={handleAddFavorite}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-md"
            >
              Add to Favorites
            </button>
          ) : (
            <button
              onClick={() => onRemove(movie.imdbID)}
              className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-md"
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
