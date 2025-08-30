import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddNotePage({ onAddNote }) {
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const navigate = useNavigate();

  const maxTitleLength = 50;
  const remainingTitleChars = maxTitleLength - title.length;

  const handleTitleChange = (event) => {
    const newTitle = event.target.value;
    // Limit title to maximum characters
    if (newTitle.length <= maxTitleLength) {
      setTitle(newTitle);
    }
  };

  const handleBodyChange = (event) => {
    setBody(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Validation
    if (!title.trim()) {
      alert('Judul catatan tidak boleh kosong!');
      return;
    }
    
    if (!body.trim()) {
      alert('Isi catatan tidak boleh kosong!');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Add note
      onAddNote({
        title: title.trim(),
        body: body.trim()
      });
      
      alert('Catatan berhasil ditambahkan!');
      navigate('/');
    } catch (error) {
      alert('Terjadi kesalahan saat menambahkan catatan!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mengosongkan form?')) {
      setTitle('');
      setBody('');
    }
  };

  return (
    <div className="add-new-page">
      {/* Navigation */}
      <div className="add-new-page__navigation">
        <Link to="/" className="add-new-page__back">
          ← Kembali ke Daftar Catatan
        </Link>
      </div>

      {/* Form */}
      <div className="add-new-page__content">
        <h2 className="add-new-page__title">✏️ Tambah Catatan Baru</h2>
        
        <form className="add-new-page__form" onSubmit={handleSubmit}>
          {/* Title Input */}
          <div className="input-group">
            <label htmlFor="title" className="input-label">
              Judul Catatan
            </label>
            <input
              type="text"
              id="title"
              className="input-text"
              placeholder="Masukkan judul catatan..."
              value={title}
              onChange={handleTitleChange}
              required
              disabled={isSubmitting}
            />
            <p className="input-helper">
              Sisa karakter: {remainingTitleChars}
              {remainingTitleChars < 10 && (
                <span className="input-helper--warning">
                  {' '}(Hampir mencapai batas maksimal)
                </span>
              )}
            </p>
          </div>

          {/* Body Input */}
          <div className="input-group">
            <label htmlFor="body" className="input-label">
              Isi Catatan
            </label>
            <textarea
              id="body"
              className="input-textarea"
              placeholder="Tulis isi catatan di sini..."
              value={body}
              onChange={handleBodyChange}
              rows="10"
              required
              disabled={isSubmitting}
            />
            <p className="input-helper">
              Jumlah karakter: {body.length}
            </p>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="submit"
              className="button button--primary"
              disabled={isSubmitting || !title.trim() || !body.trim()}
            >
              {isSubmitting ? '⏳ Menyimpan...' : '💾 Simpan Catatan'}
            </button>
            
            <button
              type="button"
              className="button button--secondary"
              onClick={handleReset}
              disabled={isSubmitting}
            >
              🔄 Reset Form
            </button>
          </div>
        </form>

        {/* Form Info */}
        <div className="add-new-page__info">
          <h3>💡 Tips:</h3>
          <ul>
            <li>Judul catatan maksimal {maxTitleLength} karakter</li>
            <li>Pastikan isi catatan informatif dan mudah dipahami</li>
            <li>Catatan akan tersimpan sebagai catatan aktif</li>
            <li>Anda dapat mengedit status arsip setelah menyimpan</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AddNotePage;