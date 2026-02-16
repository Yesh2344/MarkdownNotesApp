import { getNotes, createNote, getNote, updateNote, deleteNote } from './notesApi';

describe('notesApi', () => {
  it('should fetch notes', async () => {
    const notes = await getNotes();
    expect(notes).toBeInstanceOf(Array);
  });

  it('should create a new note', async () => {
    const note = { title: 'New Note', text: 'This is a new note' };
    const createdNote = await createNote(note);
    expect(createdNote).toHaveProperty('id');
  });

  it('should get a note by id', async () => {
    const note = await getNote(1);
    expect(note).toHaveProperty('id');
  });

  it('should update a note', async () => {
    const note = await getNote(1);
    const updatedNote = { ...note, title: 'Updated Note' };
    const result = await updateNote(note.id, updatedNote);
    expect(result).toHaveProperty('id');
  });

  it('should delete a note', async () => {
    const note = await getNote(1);
    await deleteNote(note.id);
    const notes = await getNotes();
    expect(notes).not.toContainEqual(note);
  });
});