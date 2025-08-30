import React from 'react';

function SearchBar({ searchQuery, onSearchChange }) {
  const handleSearchChange = (event) => {
    onSearchChange(event.target.value);
  };

  return (
    <div className="note-search">
      <div className="note-search__container">
        <input
          type="text"
          className="note-search__input"
          placeholder="Cari catatan berdasarkan judul..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <div className="note-search__icon">
          🔍
        </div>
      </div>
      {searchQuery && (
        <p className="note-search__info">
          Mencari: "<strong>{searchQuery}</strong>"
          <button 
            className="note-search__clear"
            onClick={() => onSearchChange('')}
          >
            ✕ Hapus
          </button>
        </p>
      )}
    </div>
  );
}

export default SearchBar;