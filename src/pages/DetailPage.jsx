import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function DetailPage({ notes, onDelete, onToggleArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
const note = notes.find(note => note.id === id);

  // If note not found, show not found message
  if (!note) {
    return (
      <div className="note-detail">
        <div className="note-detail__not-found">
          <h2>Catatan Tidak Ditemukan</h2>
          <p>Catatan yang Anda cari tidak ada atau telah dihapus.</p>
          <Link to="/" className="button button--primary">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  //saya hapus parsenya baik yg di handle delete dan toggle archivenya juga
  const { title, body, createdAt, archived } = note;

  // Format date
  const formatDate = (dateString) => {
    const options = {
      weekday: 'long',
      year: 'numeric', 
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const handleDelete = () => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus catatan "${title}"?`)) {
      onDelete((id));
      navigate('/');
    }
  };

  const handleToggleArchive = () => {
    onToggleArchive((id));
  };

  return (
    <div className="note-detail">
      {/* Navigation */}
      <div className="note-detail__navigation">
        <Link to="/" className="note-detail__back">
          ← Kembali ke Daftar Catatan
        </Link>
        
        {archived && (
          <span className="note-detail__status">
            📁 Catatan Diarsipkan
          </span>
        )}
      </div>

      {/* Note Content */}
      <article className="note-detail__content">
        <header className="note-detail__header">
          <h1 className="note-detail__title">{title}</h1>
          <p className="note-detail__date">
            📅 Dibuat pada: {formatDate(createdAt)}
          </p>
        </header>
        
        <div className="note-detail__body">
          {body.split('\n').map((paragraph, index) => (
            <p key={index} className="note-detail__paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {/* Actions */}
      <div className="note-detail__actions">
        <button
          className="button button--secondary"
          onClick={handleToggleArchive}
        >
          {archived ? '📂 Aktifkan Catatan' : '🗃️ Arsipkan Catatan'}
        </button>
        
        <button
          className="button button--danger"
          onClick={handleDelete}
        >
          🗑️ Hapus Catatan
        </button>
      </div>

      {/* Additional Info */}
      <div className="note-detail__info">
        <p className="note-detail__meta">
          ID: {id} | Status: {archived ? 'Diarsipkan' : 'Aktif'}
        </p>
      </div>
    </div>
  );
}

export default DetailPage;