// src/routes/notes.ts

import { Router } from 'express';
import * as noteStore from '../lib/store';
import { createNoteSchema, updateNoteSchema } from '../lib/schemas';
import { ZodError } from 'zod';

const router = Router();

// GET /notes (Listar todas com filtro de busca)
router.get('/', (req, res) => {
    const { search } = req.query;
    const notes = noteStore.getNotes(search as string | undefined);
    res.json(notes);
});

// GET /notes/:id (Obter nota específica)
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const note = noteStore.getNoteById(id);

    if (!note) {
        return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
});

// POST /notes (Criar nova nota)
router.post('/', (req, res) => {
    try {
        // 1. Validação do body com Zod
        const data = createNoteSchema.parse(req.body);

        // 2. Criação da nota no store
        const newNote = noteStore.addNote(data);

        // 3. Retorno da nota criada
        res.status(201).json(newNote);
    } catch (error) {
        // Se a validação do Zod falhar
        if (error instanceof ZodError) {
            return res
                .status(400)
                .json({ message: 'Validation failed', errors: error.issues });
        }
        res.status(500).json({ message: 'Internal server error' });
    }
});

// PUT /notes/:id (Atualizar nota)
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        // 1. Validação (parcial)
        const data = updateNoteSchema.parse(req.body);

        // 2. Atualização no store
        const updatedNote = noteStore.updateNote(id, data);

        if (!updatedNote) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // 3. Retorno da nota atualizada
        res.json(updatedNote);
    } catch (error) {
        if (error instanceof ZodError) {
            return res
                .status(400)
                .json({ message: 'Validation failed', errors: error.issues });
        }
        res.status(500).json({ message: 'Internal server error' });
    }
});

// DELETE /notes/:id (Remover nota)
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const success = noteStore.deleteNote(id);

    if (!success) {
        return res.status(404).json({ message: 'Note not found' });
    }

    // 204 No Content: Sucesso, mas sem corpo de resposta
    res.status(204).send();
});

export default router;