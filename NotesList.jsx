import React, { useState, useEffect } from 'react';
import { getNotes } from './notesApi';
import NoteEditor from './NoteEditor';

const NotesList = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getNotes();
      setNotes(data);
    };
    fetchNotes();
  }, []);

  const handleNoteClick = (note) => {
    setSelectedNote(note);
  };

  const handleNoteSave = (note) => {
    const updatedNotes = notes.map((n) => (n.id === note.id ? note : n));
    setNotes(updatedNotes);
    setSelectedNote(null);
  };

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id} onClick={() => handleNoteClick(note)}>
            {note.title}
          </li>
        ))}
      </ul>
      {selectedNote && (
        <NoteEditor note={selectedNote} onSave={handleNoteSave} />
      )}
    </div>
  );
};

export default NotesList;