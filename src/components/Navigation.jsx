import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="note-app__header">
      <h1>
        <Link to="/" className="note-app__title">
          📝 Aplikasi Catatan Pribadi
        </Link>
      </h1>
      
      <div className="note-app__nav">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Beranda
        </Link>
        <Link 
          to="/add" 
          className={`nav-link ${location.pathname === '/add' ? 'active' : ''}`}
        >
          + Tambah Catatan
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;