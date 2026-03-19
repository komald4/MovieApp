import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getFavorites } from "../utils/storage";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Favorites</h2>
      <div className="flex flex-col space-y-6">
        {favorites.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
    </div>
  );
}