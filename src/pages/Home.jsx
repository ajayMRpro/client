// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { api } from '../api';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get('/movies')
      .then(res => setMovies(res.data))
      .catch(err => console.error('Error fetching movies:', err));
  }, []);

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', background: '#f8f9fa', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>Welcome to MovieHub 🍿</h1>
        <p style={{ color: '#555', fontSize: '1.2rem' }}>
          Discover and explore the latest movies!
        </p>
      </header>
      <section>
        <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Movies Now 🎬</h2>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {movies.length === 0 ? (
            <p>No movies found.</p>
          ) : (
            movies.map(movie => (
              <MovieCard key={movie._id} movie={movie} />
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
