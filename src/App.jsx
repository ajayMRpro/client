import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Book from './pages/Book';
import MyBookings from './pages/MyBookings';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

function App() {
  return (
    <Router>
      <nav
        style={{
          padding: '1rem',
          background: '#eee',
          borderBottom: '2px solid #ccc',
          borderRadius: '0 0 10px 10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
        }}
      >
        <style>
          {`
            .nav-link {
              font-size: 1.2rem;
              font-weight: bold;
              color: #333;
              text-decoration: none;
              padding: 0.5rem 1rem;
              border-radius: 5px;
              transition: background 0.2s;
            }
            .nav-link:hover {
              background: #d3e0ff;
              color: #1a237e;
            }
          `}
        </style>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '1.5rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/book" className="nav-link">
            Book
          </Link>
          <Link to="/my-bookings" className="nav-link">
            My Bookings
          </Link>
          {/* Clerk Auth Buttons */}
          <SignedOut>
            <SignInButton />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>
    </Router>
  );
}

export default App;
