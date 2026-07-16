import express from 'express';
import { createNote, deleteNote, getNoteById, getNotes, updateNote } from '../db/dataUtils.js';
import { noteDataSchema, noteIdSchema } from '../utils/notesValidations.js';

const router = express.Router();

router.get('/', async(req, res, next)=>{
    try{
        const notes = await getNotes()
        return res.status(200).json(JSON.parse(notes));
    }catch(error){
        next({message: "Failed to fetch notes.", status: 500})
    }
})

router.get('/:id', async(req, res, next)=>{
    try{
        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            return next({message: noteId.error.issues, status: 400})
        }

        const noteById = await getNoteById(noteId.data.id);
        if(!noteById){
            return next({message: `No entry found with id: ${noteId.data.id}`, status: 400})
        }
        
        return res.status(200).json(noteById);
    }catch(error){
        next({message: `Failed to fetch note with id: ${noteId.data}.`, status: 500})
    }
})

router.post('/', async(req, res, next)=>{
    try{
        const noteData = noteDataSchema.safeParse(req.body);
        if(!noteData.success){
            return next({message: noteData.error.issues, status: 400})
        }

        await createNote(noteData.data);
        
        return res.status(201).send("Note added successfully");
    }catch(error){
        next({message: `Failed to create note`, status: 500})
    }
})

router.put('/:id', async(req, res, next)=>{
    try{
        const noteData = noteDataSchema.safeParse(req.body);
        if(!noteData.success){
            return next({message: noteData.error.issues, status: 400})
        }

        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            return next({message: noteId.error.issues, status: 400})
        }

        await updateNote(noteId.data.id, noteData.data);
        
        return res.status(201).send("Note updated successfully");
    }catch(error){
        next({message: `Failed to update note`, status: 500})
    }
})

router.delete('/:id', async(req, res, next)=>{
    try{
        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            return next({message: noteId.error.issues, status: 400})
        }

        const noteById = await getNoteById(noteId.data.id);
        if(!noteById){
            return next({message: `No entry found with id: ${noteId.data.id}`, status: 400})
        }
        
        await deleteNote(noteId.data.id);
        
        return res.status(200).send("Note deleted successfully");
    }catch(error){
        next({message: `Failed to delete note`, status: 500})
    }
})

export default router;