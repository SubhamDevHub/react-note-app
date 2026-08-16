import type { Note } from '../types/note';

interface NoteEditorProps {
  note: Note | undefined;
  onChange: (
    updates: Partial<Pick<Note, 'title' | 'content'>>,
  ) => void;
}

function NoteEditor({
  note,
  onChange,
}: NoteEditorProps) {
  if (!note) {
    return (
      <main className="editor empty-editor">
        <h2>Welcome to My Notes</h2>

        <p>
          Click the + button to create your first note.
        </p>
      </main>
    );
  }

  return (
    <main className="editor">
      <input
        type="text"
        className="title-input"
        value={note.title}
        onChange={(event) =>
          onChange({
            title: event.target.value,
          })
        }
        placeholder="Note title"
        aria-label="Note title"
      />

      <textarea
        className="content-input"
        value={note.content}
        onChange={(event) =>
          onChange({
            content: event.target.value,
          })
        }
        placeholder="Start writing..."
        aria-label="Note content"
      />

      <div className="editor-footer">
  <span>{note.content.length} characters</span>

  <span>Saved automatically</span>
</div>
    </main>
  );
}

export default NoteEditor;