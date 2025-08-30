import React from 'react';
import { Link } from 'react-router-dom';

function NoteCard({ note, onDelete, onToggleArchive }) {
  const { id, title, body, createdAt, archived } = note;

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

  const truncateBody = (text, maxLength = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const handleDelete = (e) => {
    e.preventDefault(); // Prevent navigation to detail page
    if (window.confirm(`Apakah Anda yakin ingin menghapus catatan "${title}"?`)) {
      onDelete(id);
    }
  };

  const handleToggleArchive = (e) => {
    e.preventDefault(); // Prevent navigation to detail page
    onToggleArchive(id);
  };

  return (
    <div className={`note-item ${archived ? 'note-item--archived' : ''}`}>
      <Link to={`/notes/${id}`} className="note-item__link">
        <div className="note-item__content">
          <h3 className="note-item__title">{title}</h3>
          <p className="note-item__date">{formatDate(createdAt)}</p>
          <p className="note-item__body">{truncateBody(body)}</p>
        </div>
      </Link>
      
      <div className="note-item__actions">
        <button
          className="note-item__action note-item__action--archive"
          onClick={handleToggleArchive}
          title={archived ? 'Pindahkan ke aktif' : 'Pindahkan ke arsip'}
        >
          {archived ? '📂 Aktifkan' : '🗃️ Arsipkan'}
        </button>
        
        <button
          className="note-item__action note-item__action--delete"
          onClick={handleDelete}
          title="Hapus catatan"
        >
          🗑️ Hapus
        </button>
      </div>
      
      {archived && (
        <div className="note-item__badge">
          📁 Diarsipkan
        </div>
      )}
    </div>
  );
}

export default NoteCard;