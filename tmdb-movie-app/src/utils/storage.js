export const getCached = (key) => {
  const cached = localStorage.getItem(key);
  if (!cached) return null;
  const { data, timestamp } = JSON.parse(cached);
  return Date.now() - timestamp > 3600000 ? null : data;
};

export const setCache = (key, data) => {
  localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
};

export const getFavorites = () => JSON.parse(localStorage.getItem("favorites") || "[]");

export const toggleFavorite = (movie) => {
  let favs = getFavorites();
  const exists = favs.find((m) => m.id === movie.id);
  favs = exists ? favs.filter((m) => m.id !== movie.id) : [...favs, movie];
  localStorage.setItem("favorites", JSON.stringify(favs));
};
