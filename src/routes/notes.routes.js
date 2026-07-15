import express from 'express';
import { createNote, deleteNote, getNoteById, getNotes, updateNote } from '../db/dataUtils.js';
import { noteDataSchema, noteIdSchema } from '../utils/notesValidations.js';

const router = express.Router();

router.get('/', async(req, res)=>{
    try{
        const notes = await getNotes()
        return res.status(200).json(JSON.parse(notes));
    }catch(error){
        console.error("ERROR while fetching data: ", error);
        res.status(500).json({
            error: {message: "Failed to fetch notes."}
        });
    }
})

router.get('/:id', async(req, res)=>{
    try{
        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            res.status(400).json({
                error: {message: noteId.error.issues}
            })
        }

        const noteById = await getNoteById(noteId.data.id);
        
        return res.status(200).json(noteById);
    }catch(error){
        console.error("ERROR while fetching data: ", error);
        res.status(500).json({
            error: {message: `Failed to fetch note with id: ${noteId.data}.`}
        });
    }
})

router.post('/', async(req, res)=>{
    try{
        const noteData = noteDataSchema.safeParse(req.body);
        if(!noteData.success){
            return res.status(400).json({
                error: {message: noteData.error.issues}
            })
        }

        await createNote(noteData.data);
        
        return res.status(201).send("Note added successfully");
    }catch(error){
        console.error("ERROR while fetching data: ", error);
        res.status(500).json({
            error: {message: `Failed to create note`}
        });
    }
})

router.put('/:id', async(req, res)=>{
    try{
        const noteData = noteDataSchema.safeParse(req.body);
        if(!noteData.success){
            return res.status(400).json({
                error: {message: noteData.error.issues}
            })
        }

        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            res.status(400).json({
                error: {message: noteId.error.issues}
            })
        }

        await updateNote(noteId.data.id, noteData.data);
        
        return res.status(201).send("Note updated successfully");
    }catch(error){
        console.error("ERROR while fetching data: ", error);
        res.status(500).json({
            error: {message: `Failed to update note`}
        });
    }
})

router.delete('/:id', async(req, res)=>{
    try{
        const noteId = noteIdSchema.safeParse(req.params);
        if(!noteId.success){
            res.status(400).json({
                error: {message: noteId.error.issues}
            })
        }
        await deleteNote(noteId.data.id);
        
        return res.status(200).send("Note deleted successfully");
    }catch(error){
        console.error("ERROR while fetching data: ", error);
        res.status(500).json({
            error: {message: `Failed to delete note`}
        });
    }
})

export default router;