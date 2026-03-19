import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getCached, setCache } from "../utils/storage";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cached = getCached("trending");
    if (cached) return setMovies(cached);

    fetch("http://localhost:3002/api/trending")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setMovies(data);
        setCache("trending", data);
      })
      .catch(() => setError("Failed to fetch movies"));
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Trending Movies</h2>
      <div className="flex flex-col space-y-6">
        {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
    </div>
  );
}