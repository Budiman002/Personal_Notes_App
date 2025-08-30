import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-page__content">
        <div className="not-found-page__icon">
          🔍❌
        </div>
        
        <h1 className="not-found-page__title">
          404 - Halaman Tidak Ditemukan
        </h1>
        
        <p className="not-found-page__message">
          Oops! Halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        
        <div className="not-found-page__suggestions">
          <h3>Mungkin Anda mencari:</h3>
          <ul>
            <li>
              <Link to="/" className="not-found-page__link">
                🏠 Halaman Beranda
              </Link>
              <span> - Lihat semua catatan Anda</span>
            </li>
            <li>
              <Link to="/add" className="not-found-page__link">
                ➕ Tambah Catatan Baru
              </Link>
              <span> - Buat catatan baru</span>
            </li>
          </ul>
        </div>
        
        <div className="not-found-page__actions">
          <Link to="/" className="button button--primary">
            🏠 Kembali ke Beranda
          </Link>
          
          <button 
            className="button button--secondary"
            onClick={() => window.history.back()}
          >
            ← Kembali ke Halaman Sebelumnya
          </button>
        </div>
        
        <div className="not-found-page__help">
          <p>
            <strong>Bantuan:</strong> Jika Anda yakin alamat URL yang Anda masukkan benar, 
            kemungkinan halaman tersebut telah dipindahkan atau dihapus.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;