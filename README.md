# MovieApp

A full-stack web application for browsing trending movies using The Movie Database (TMDB) API. Built with React (frontend) and Express.js (backend).

## Features

- Browse trending movies
- View detailed information about each movie
- Add/remove movies to/from favorites
- Responsive design with Tailwind CSS
- Caching for improved performance

## Tech Stack

- **Frontend**: React, React Router, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, CORS
- **API**: TMDB API

## Prerequisites

- Node.js (v16 or higher)
- TMDB API Key (get one from [TMDB](https://www.themoviedb.org/settings/api))

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd MovieApp
   ```

2. Install backend dependencies:
   ```bash
   cd server
   npm install
   cd ..
   ```

3. Install frontend dependencies:
   ```bash
   cd tmdb-movie-app
   npm install
   cd ..
   ```

4. Create a `.env` file in the root directory and add your TMDB API key:
   ```
   TMDB_API_KEY=your_api_key_here
   ```

## Running the Application

1. Start the backend server:
   ```bash
   node server/server.js
   ```
   The server will run on `http://localhost:3002`.

2. In a new terminal, start the frontend:
   ```bash
   cd tmdb-movie-app
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## API Endpoints

- `GET /api/trending` - Get trending movies
- `GET /api/movie/:id` - Get details for a specific movie

## Project Structure

```
MovieApp/
├── server.js              # Backend server
├── .env                   # Environment variables
├── package.json           # Backend dependencies
├── tmdb-movie-app/        # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   └── ...
│   ├── package.json       # Frontend dependencies
│   └── ...
└── README.md              # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.