import { useState } from 'react';
import './App.css';

import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';
import ThemeToggle from './components/ThemeToggle';

import { useNotes } from './hooks/useNotes';

function App() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
  } = useNotes();

  const [selectedId, setSelectedId] =
  useState<string | null>(() => notes[0]?.id ?? null);

const [search, setSearch] = useState('');

  const createNote = () => {
    const newNoteId = addNote();
    setSelectedId(newNoteId);
  };

  const removeNote = (id: string) => {
    const deletedIndex = notes.findIndex(
      (note) => note.id === id,
    );

    const nextNote =
      notes[deletedIndex + 1] ??
      notes[deletedIndex - 1] ??
      null;

    deleteNote(id);

    if (selectedId === id) {
      setSelectedId(nextNote?.id ?? null);
    }
  };

  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const selectedNote = notes.find(
    (note) => note.id === selectedId,
  );

  return (
    <div className="app">
      <ThemeToggle />
      <NoteList
        notes={filteredNotes}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onCreate={createNote}
        onDelete={removeNote}
        search={search}
        onSearchChange={setSearch}
      />
     

      <NoteEditor
        note={selectedNote}
        onChange={(updates) => {
          if (selectedId) {
            updateNote(selectedId, updates);
          }
        }}
      />
    </div>
  );
}

export default App;