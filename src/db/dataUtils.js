import fs from 'fs/promises';
import { getCurrentDate } from '../utils/utils.js';

const getNotes = async()=>{
    const notes = await fs.readFile('./src/db/notesData.json','utf8');
    return notes;
}

const getNoteById = async(id)=>{
    const notes = await fs.readFile('./src/db/notesData.json','utf8');
    const parsedNotes = JSON.parse(notes);
    const note = parsedNotes[`${id}`];
    return note;
}

const createNote = async(noteData)=>{
    const notes = await fs.readFile('./src/db/notesData.json','utf8');
    const parsedNotes = JSON.parse(notes);
    const id = Date.now();
    const note = {
        description: noteData?.description,
        createdDate: getCurrentDate(),
        updatedDate: getCurrentDate()
    }
    const newNotes = {...parsedNotes, [id]:note};
    await fs.writeFile('./src/db/notesData.json',JSON.stringify(newNotes, null, 2), 'utf8');
    return;
}

const updateNote = async(id, noteData)=>{
    const notes = await fs.readFile('./src/db/notesData.json','utf8');

    const parsedNotes = JSON.parse(notes);
    const note = parsedNotes[id];
    note.description = noteData?.description;
    note.updatedDate = getCurrentDate();

    await fs.writeFile('./src/db/notesData.json',JSON.stringify(parsedNotes, null, 2), 'utf8');
    return;
}

const deleteNote = async(id)=>{
    const notes = await fs.readFile('./src/db/notesData.json','utf8');

    const parsedNotes = JSON.parse(notes);
    delete parsedNotes[id];

    await fs.writeFile('./src/db/notesData.json',JSON.stringify(parsedNotes, null, 2), 'utf8');
    return;
}

export {getNotes, getNoteById, createNote, updateNote, deleteNote}