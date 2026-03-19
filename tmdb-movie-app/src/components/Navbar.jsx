import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex gap-16 p-4 bg-gray-100">
      <Link to="/">Home</Link> <Link to="/favorites">Favorites</Link>
    </nav>
  );
}