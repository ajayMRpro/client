import React, { useEffect, useState } from 'react';
import { api } from '../api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/bookings')
      .then(res => setBookings(res.data))
      .catch(err => console.error('Error fetching bookings:', err));
  }, []);

  return (
    <div className="my-bookings-container">
      <h2>My Bookings 🎟️</h2>
      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings yet.</p>
      ) : (
        <ul className="bookings-list">
          {bookings.map((b, i) => (
            <li key={i} className="booking-item">
              <strong>{b.userName}</strong> booked <strong>{b.seatCount}</strong> seat(s) for{' '}
              <strong>{b.movieId?.title || '[Movie Not Found]'}</strong> at{' '}
              <strong>{b.showTime}</strong>
            </li>
          ))}
        </ul>
      )}
      <style>{`
        .my-bookings-container {
          padding: 2rem;
          max-width: 600px;
          margin: 0 auto;
          background: #e38e8eff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.07);
        }
        .my-bookings-container h2 {
          margin-bottom: 1.5rem;
          color: #333;
        }
        .no-bookings {
          color: #888;
          font-style: italic;
        }
        .bookings-list {
          list-style: none;
          padding: 0;
        }
        .booking-item {
          margin-bottom: 1rem;
          padding: 1rem;
          background: #fff;
          border-radius: 6px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.04);
        }
        .booking-item strong {
          color: #0078d4;
        }
      `}</style>
    </div>
  );
};

export default MyBookings;
