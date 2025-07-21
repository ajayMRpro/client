// src/components/MovieCard.jsx
import React from 'react';

const MovieCard = ({ movie }) => {
  // Accept a "cardSize" prop to control the card's width
  const cardStyle = {
    width: movie.cardSize || '260px', // fallback to 260px if not provided
  };

  return (
    <div className="movie-card" style={cardStyle}>
      <img src={movie.poster} alt={movie.title} className="movie-card__poster" />
      <h3 className="movie-card__title">{movie.title}</h3>
      <p className="movie-card__description">{movie.description}</p>
      <p className="movie-card__shows">
        <strong>Shows:</strong> {movie.availableShows.join(', ')}
      </p>
      <style>{`
        .movie-card {
          border: 1px solid #ccc;
          border-radius: 16px;
          padding: 1.2rem;
          background: #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,0.07);
          transition: box-shadow 0.3s, transform 0.3s, border-color 0.3s;
          cursor: pointer;
        }
        .movie-card:hover {
          box-shadow: 0 8px 24px rgba(0,120,212,0.25), 0 0 16px 2px #0078d4;
          transform: translateY(-6px) scale(1.03);
          border-color: #0078d4;
        }
        .movie-card__poster {
          width: 100%;
          border-radius: 12px;
          margin-bottom: 0.8rem;
          transition: filter 0.3s, box-shadow 0.3s;
        }
        .movie-card:hover .movie-card__poster {
          filter: brightness(0.95) saturate(1.2);
          box-shadow: 0 0 16px 2px #0078d4;
        }
        .movie-card__title {
          margin: 0.2rem 0 0.5rem 0;
          font-size: 1.25rem;
          color: #222;
        }
        .movie-card__description {
          font-size: 0.97rem;
          color: #555;
          margin-bottom: 0.7rem;
        }
        .movie-card__shows {
          font-size: 0.93rem;
          color: #0078d4;
        }
      `}</style>
    </div>
  );
};

export default MovieCard;
