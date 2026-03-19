require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3002;

app.use(cors());

app.get('/', (req, res) => {
  res.send('MovieApp API Server is running');
});

app.get('/api/movie/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch movie data' });
  }
});

app.get('/api/trending', async (req, res) => {
  try {
    const response = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${process.env.TMDB_API_KEY}`);
    const data = await response.json();
    res.json(data.results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trending movies' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});