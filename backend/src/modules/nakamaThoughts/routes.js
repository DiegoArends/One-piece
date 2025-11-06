const express = require('express');
const router = express.Router();
const nakamaThoughtsController = require('./controllers');

module.exports = (db) => {
    // Ruta para obtener todos los pensamientos/cartas
    router.get('/', nakamaThoughtsController.getAllNakamaThoughts(db));

    // Ruta para obtener un pensamiento/carta por ID
    router.get('/:id', nakamaThoughtsController.getNakamaThoughtById(db));

    // Ruta para crear un nuevo pensamiento/carta
    router.post('/', nakamaThoughtsController.createNakamaThought(db));

    // Ruta para actualizar un pensamiento/carta existente
    router.put('/:id', nakamaThoughtsController.updateNakamaThought(db));

    // Ruta para eliminar un pensamiento/carta
    router.delete('/:id', nakamaThoughtsController.deleteNakamaThought(db));

    // Ruta para descargar un pensamiento/carta como imagen
    router.get('/:id/image', nakamaThoughtsController.downloadThoughtAsImage(db));

    return router;
};
