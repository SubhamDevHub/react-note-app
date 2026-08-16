import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Note } from '../types/note';

const STORAGE_KEY = 'notes-app:notes';

function createId() {
  return crypto.randomUUID();
}

export function useNotes() {
  const [notes, setNotes] = useLocalStorage<Note[]>(
    STORAGE_KEY,
    [],
  );

  const addNote = useCallback(() => {
    const now = new Date().toISOString();

    const newNote: Note = {
      id: createId(),
      title: 'Untitled Note',
      content: '',
      createdAt: now,
      updatedAt: now,
    };

    setNotes((currentNotes) => [
      newNote,
      ...currentNotes,
    ]);

    return newNote.id;
  }, [setNotes]);

  const updateNote = useCallback(
    (
      id: string,
      updates: Partial<Pick<Note, 'title' | 'content'>>,
    ) => {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === id
            ? {
                ...note,
                ...updates,
                updatedAt: new Date().toISOString(),
              }
            : note,
        ),
      );
    },
    [setNotes],
  );

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((currentNotes) =>
        currentNotes.filter(
          (note) => note.id !== id,
        ),
      );
    },
    [setNotes],
  );

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
  };
}