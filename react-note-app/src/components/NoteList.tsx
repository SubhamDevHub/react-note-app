import type { Note } from '../types/note';

interface NoteListProps {
  notes: Note[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

function NoteList({
  notes,
  selectedId,
  onSelect,
  onCreate,
  onDelete,
  search,
  onSearchChange,
}: NoteListProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>My Notes</h1>

        <button
          type="button"
          className="add-button"
          onClick={onCreate}
          aria-label="Create note"
        >
          +
        </button>
      </div>

      <input
        type="search"
        className="search-input"
        value={search}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
        placeholder="Search notes..."
        aria-label="Search notes"
      />

      <div className="note-list">
        {notes.length === 0 ? (
          <p className="empty-message">
            No notes yet.
            <br />
            Click + to create one.
          </p>
        ) : (
          notes.map((note) => (
            <div className="note-item" key={note.id}>
              <button
                type="button"
                className={
                  selectedId === note.id
                    ? 'note-button active'
                    : 'note-button'
                }
                onClick={() => onSelect(note.id)}
              >
                <strong>
                  {note.title || 'Untitled Note'}
                </strong>

                <span>
                  {note.content
                    ? note.content.slice(0, 40)
                    : 'Empty note'}
                </span>
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={() => onDelete(note.id)}
                aria-label={`Delete ${
                  note.title || 'note'
                }`}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

export default NoteList;