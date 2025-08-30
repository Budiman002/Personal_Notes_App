import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import AddNotePage from './pages/AddNotePage';
import NotFoundPage from './pages/NotFoundPage';
import Navigation from './components/Navigation';
import { getInitialData } from './utils/local-data';
import './styles/style.css';

function App() {
  const [notes, setNotes] = React.useState([]);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Load initial data
  React.useEffect(() => {
    const initialNotes = getInitialData();
    setNotes(initialNotes);
  }, []);

  // Add new note
  const addNote = (noteData) => {
    const newNote = {
      id: +new Date(),
      title: noteData.title,
      body: noteData.body,
      createdAt: new Date().toISOString(),
      archived: false
    };
    setNotes([newNote, ...notes]);
  };

  // Delete note
  const deleteNote = (noteId) => {
    const updatedNotes = notes.filter(note => note.id !== noteId);
    setNotes(updatedNotes);
  };

  // Archive/Unarchive note
  const toggleArchive = (noteId) => {
    const updatedNotes = notes.map(note =>
      note.id === noteId 
        ? { ...note, archived: !note.archived }
        : note
    );
    setNotes(updatedNotes);
  };

  // Filter notes based on search query
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Router>
      <div className="note-app">
        <Navigation />
        
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                notes={filteredNotes}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            } 
          />
          <Route 
            path="/notes/:id" 
            element={
              <DetailPage 
                notes={notes}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            } 
          />
          <Route 
            path="/add" 
            element={
              <AddNotePage 
                onAddNote={addNote}
              />
            } 
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;