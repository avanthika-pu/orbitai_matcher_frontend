// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RightFitMatcher from './components/RightFitMatcher';
import UniversityDirectory from './components/UniversityDirectory';
import './App.css'; 

const NavLinkStyle = {
  color: 'var(--color-text-light)',
  textDecoration: 'none',
  padding: '8px 15px',
  borderRadius: '4px',
  transition: 'background-color 0.2s',
};

const App = () => {
  return (
    <Router>
      <header style={{ 
        padding: '15px 0', 
        background: 'var(--color-dark)', 
        color: 'var(--color-text-light)', 
        borderBottom: '3px solid var(--color-primary)' 
      }}>
        <nav style={{ 
          margin: '0 auto', 
          display: 'flex', 
          alignItems: 'center',
          gap: '30px', 
          padding: '0 40px' // Edge-to-edge padding
        }}>
          <span style={{ 
            fontWeight: '900', 
            fontSize: '1.4em', 
            color: 'var(--color-primary)' 
          }}>
            ORBIT AI
          </span>
          <Link to="/" style={NavLinkStyle}>
            Right Fit Matcher
          </Link>
          <Link to="/universities" style={NavLinkStyle}>
            University Directory
          </Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<RightFitMatcher />} />
          <Route path="/universities" element={<UniversityDirectory />} />
        </Routes>
      </main>
      <footer style={{ 
        textAlign: 'center', 
        padding: '20px', 
        background: 'var(--color-dark)', 
        color: 'var(--color-text-light)', 
        fontSize: '0.8em', 
        marginTop: 'auto' 
      }}>
      </footer>
    </Router>
  );
};

export default App;