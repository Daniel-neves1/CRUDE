import { Note } from '../types/note';
import { v4 as uuidv4 } from 'uuid';


const notes = new Map<string, Note>();


export const addNote = (data: { title: string; content: string }): Note => {
    const now = new Date();

    const newNote: Note = {
        id: uuidv4(),
        ...data,
        createdAt: now,
        updatedAt: now,
    };

    notes.set(newNote.id, newNote);
    return newNote;
};


export const getNotes = (search?: string): Note[] => {

    const allNotes = Array.from(notes.values());

    if (search) {
        const lowerCaseSearch = search.toLowerCase();
        return allNotes.filter(
            (note) =>
                note.title.toLowerCase().includes(lowerCaseSearch) ||
                note.content.toLowerCase().includes(lowerCaseSearch)
        );
    }


    return allNotes.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

export const getNoteById = (id: string): Note | undefined => {
    return notes.get(id);
};

export const updateNote = (
    id: string,
    data: Partial<Pick<Note, 'title' | 'content'>>
): Note | undefined => {
    const existingNote = notes.get(id);

    if (!existingNote) {
        return undefined;
    }

    const updatedNote: Note = {
        ...existingNote,
        ...data,
        updatedAt: new Date(),
    };

    notes.set(id, updatedNote);
    return updatedNote;
};


export const deleteNote = (id: string): boolean => {
    return notes.delete(id);
};