import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFavorites, toggleFavorite } from "../utils/storage";

export default function MovieCard({ movie }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(getFavorites().some((m) => m.id === movie.id));
  }, [movie.id]);

  const handleFav = () => {
    toggleFavorite(movie);
    setIsFav(!isFav);
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
      <Link to={`/movie/${movie.id}`} className="flex items-center space-x-4 flex-1">
        <img
          src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
          alt={movie.title}
          className="w-24 h-auto rounded"
        />
        <div>
          <h3 className="font-bold text-lg">{movie.title}</h3>
          <p className="text-sm text-gray-600">{movie.release_date ? new Date(movie.release_date).getFullYear() : ''}</p>
        </div>
      </Link>
      <button onClick={handleFav} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
        {isFav ? "❤️" : "🤍"}
      </button>
    </div>
  );
}