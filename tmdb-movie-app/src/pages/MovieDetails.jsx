import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3002/api/movie/${id}`)
      .then((res) => res.json())
      .then(setMovie)
      .catch(() => setMovie(null));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{movie.title}</h1>
      <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} />
      <p>{movie.overview}</p>
      <Link to="/">Back</Link>
    </div>
  );
}