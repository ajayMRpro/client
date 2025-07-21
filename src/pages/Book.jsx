import React, { useEffect, useState } from 'react';
import { api } from '../api';

const Book = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState('');
  const [selectedShow, setSelectedShow] = useState('');
  const [userName, setUserName] = useState('');
  const [seatCount, setSeatCount] = useState(1);
  const [message, setMessage] = useState('');

 useEffect(() => {
  api.get('/movies')
    .then(res => {
      console.log('Fetched movies:', res.data); // 🐞 check this in browser console
      const validMovies = res.data.filter(
        movie => movie.title && movie.availableShows && movie.availableShows.length > 0
      );
      setMovies(validMovies);
    })
    .catch(err => console.error('Error fetching movies:', err));
}, []);



  const handleBooking = async () => {
    if (!selectedMovie || !selectedShow || !userName) {
      setMessage('Please fill all fields.');
      return;
    }

    try {
      await api.post('/bookings', {
        movieId: selectedMovie,
        userName,
        showTime: selectedShow,
        seatCount
      });
      setMessage('🎉 Booking successful!');
    } catch (error) {
      console.error(error);
      setMessage('Booking failed.');
    }
  };

  const currentMovie = movies.find(m => m._id === selectedMovie);

  return (
    <div style={{ padding: '2rem' , backgroundColor: '#e6b0b0ff', borderRadius: '10px', maxWidth: '600px', margin: 'auto', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
      <h2>Book a Ticket 🎟️</h2>

      <label style={{ fontWeight: 'bold' }}>Movie:</label>
      <select value={selectedMovie} onChange={e => setSelectedMovie(e.target.value)}>
        <option value="">-- Select Movie --</option>
        {movies.map(movie => (
          <option key={movie._id} value={movie._id}>{movie.title}</option>
        ))}
      </select>

      {selectedMovie && (
        <>
          <br /><br />
          <label>Show Time:</label>
          <select value={selectedShow} onChange={e => setSelectedShow(e.target.value)}>
            <option value="">-- Select Time --</option>
            {currentMovie?.availableShows.map((show, index) => (
              <option key={index} value={show}>{show}</option>
            ))}
          </select>
        </>
      )}

      <br /><br />
      <label style={{ fontWeight: 'bold' }}>Your Name:</label>
      <input value={userName} onChange={e => setUserName(e.target.value)} />

      <br /><br />
      <label style={{ fontWeight: 'bold'  }}>Number of Seats:</label>
      <input
        type="number"
        min="1"
        value={seatCount}
        onChange={e => setSeatCount(Number(e.target.value))}
      />

      <br /><br />
      <button onClick={handleBooking}>Book Now</button>

      <p>{message}</p>
    </div>
  );
};

export default Book;
