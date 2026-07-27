import express from 'express';
import { createNoteController, deleteNoteController, getAllNotesController, noteByIdController, updateNoteController } from '../controllers/notes.controllers.js';

const router = express.Router();

router.get('/', getAllNotesController)

router.get('/:id', noteByIdController)

router.post('/', createNoteController)

router.put('/:id', updateNoteController)

router.delete('/:id', deleteNoteController)

export default router;