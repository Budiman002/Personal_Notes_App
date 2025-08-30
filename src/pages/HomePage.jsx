import React from 'react';
import SearchBar from '../components/SearchBar';
import NoteCard from '../components/NoteCard';

function HomePage({ notes, searchQuery, onSearchChange, onDelete, onToggleArchive }) {
  const [activeTab, setActiveTab] = React.useState('active'); // 'active' or 'archived'

  const activeNotes = notes.filter(note => !note.archived);
  const archivedNotes = notes.filter(note => note.archived);

  const currentNotes = activeTab === 'active' ? activeNotes : archivedNotes;

  return (
    <div className="note-app__body">
      {/* Search Bar */}
      <SearchBar 
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
      />

      {/* Tab Navigation */}
      <div className="note-tabs">
        <button 
          className={`tab-button ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Catatan Aktif ({activeNotes.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'archived' ? 'active' : ''}`}
          onClick={() => setActiveTab('archived')}
        >
          Arsip ({archivedNotes.length})
        </button>
      </div>

      {/* Notes List */}
      <div className="notes-list">
        <h2 className="notes-list__title">
          {activeTab === 'active' ? 'Catatan Aktif' : 'Arsip'}
        </h2>
        
        {currentNotes.length === 0 ? (
          <div className="notes-list__empty-message">
            <p>
              {searchQuery 
                ? `Tidak ada catatan ${activeTab === 'active' ? 'aktif' : 'arsip'} yang cocok dengan pencarian "${searchQuery}"`
                : `Tidak ada catatan ${activeTab === 'active' ? 'aktif' : 'di arsip'}`
              }
            </p>
          </div>
        ) : (
          <div className="notes-list__container">
            {currentNotes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={onDelete}
                onToggleArchive={onToggleArchive}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;