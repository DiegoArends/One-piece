// src/modules/dailyQuotes/routes.js
const express = require('express');
const router = express.Router();

// Usar la instancia de base de datos del archivo principal
let db = null;

// Función para obtener la instancia de la base de datos
const getDatabase = () => {
    if (!db) {
        const Database = require('../../database/database');
        db = new Database();
    }
    return db;
};

// ===== RUTAS DEL MÓDULO DAILY QUOTES =====

// GET /api/quotes - Obtener todas las frases
router.get('/', (req, res) => {
    const { character_type, arc, limit } = req.query;
    
    let query = "SELECT * FROM quotes WHERE 1=1";
    let params = [];
    
    // Filtros opcionales
    if (character_type) {
        query += " AND character_type = ?";
        params.push(character_type);
    }
    
    if (arc) {
        query += " AND arc = ?";
        params.push(arc);
    }
    
    query += " ORDER BY created_at DESC";
    
    if (limit) {
        query += " LIMIT ?";
        params.push(parseInt(limit));
    }
    
    getDatabase().db.all(query, params, (err, rows) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error obteniendo frases: ' + err.message
            });
        }
        
        res.json({
            success: true,
            data: rows,
            count: rows.length,
            filters: { character_type, arc, limit }
        });
    });
});

// GET /api/quotes/daily - Obtener frase del día
router.get('/daily', (req, res) => {
    getDatabase().getQuoteOfTheDay((err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error obteniendo frase del día: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'No hay frases disponibles'
            });
        }
        
        res.json({
            success: true,
            data: row,
            message: 'Frase del día obtenida'
        });
    });
});

// GET /api/quotes/random - Obtener frase aleatoria
router.get('/random', (req, res) => {
    getDatabase().getRandomQuote((err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error obteniendo frase aleatoria: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'No hay frases disponibles'
            });
        }
        
        res.json({
            success: true,
            data: row,
            message: 'Frase aleatoria obtenida'
        });
    });
});

// GET /api/quotes/:id - Obtener frase por ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            error: 'ID de frase inválido'
        });
    }
    
    getDatabase().getQuoteById(parseInt(id), (err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error obteniendo frase: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'Frase no encontrada'
            });
        }
        
        res.json({
            success: true,
            data: row,
            message: 'Frase obtenida'
        });
    });
});

// POST /api/quotes - Crear nueva frase
router.post('/', (req, res) => {
    const { text, author, episode, character_type, arc } = req.body;
    
    // Validaciones
    if (!text || text.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'El texto de la frase es requerido'
        });
    }
    
    if (!author || author.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'El autor de la frase es requerido'
        });
    }
    
    const newQuote = {
        text: text.trim(),
        author: author.trim(),
        episode: episode ? episode.trim() : null,
        character_type: character_type || 'protagonist',
        arc: arc ? arc.trim() : null
    };
    
    getDatabase().addQuote(newQuote, function(err) {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error creando frase: ' + err.message
            });
        }
        
        // Obtener la frase creada con su ID
        getDatabase().getQuoteById(this.lastID, (err, row) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error obteniendo frase creada: ' + err.message
                });
            }
            
            res.status(201).json({
                success: true,
                data: row,
                message: '¡Nueva frase pirata agregada!'
            });
        });
    });
});

// PUT /api/quotes/:id - Actualizar frase
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { text, author, episode, character_type, arc, is_favorite } = req.body;
    
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            error: 'ID de frase inválido'
        });
    }
    
    // Verificar que la frase existe
    getDatabase().getQuoteById(parseInt(id), (err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error verificando frase: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'Frase no encontrada'
            });
        }
        
        // Construir query de actualización
        let query = "UPDATE quotes SET updated_at = CURRENT_TIMESTAMP";
        let params = [];
        
        if (text !== undefined) {
            query += ", text = ?";
            params.push(text.trim());
        }
        if (author !== undefined) {
            query += ", author = ?";
            params.push(author.trim());
        }
        if (episode !== undefined) {
            query += ", episode = ?";
            params.push(episode ? episode.trim() : null);
        }
        if (character_type !== undefined) {
            query += ", character_type = ?";
            params.push(character_type);
        }
        if (arc !== undefined) {
            query += ", arc = ?";
            params.push(arc ? arc.trim() : null);
        }
        if (is_favorite !== undefined) {
            query += ", is_favorite = ?";
            params.push(is_favorite);
        }
        
        query += " WHERE id = ?";
        params.push(parseInt(id));
        
        db.db.run(query, params, function(err) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error actualizando frase: ' + err.message
                });
            }
            
            // Obtener la frase actualizada
            getDatabase().getQuoteById(parseInt(id), (err, row) => {
                if (err) {
                    return res.status(500).json({
                        success: false,
                        error: 'Error obteniendo frase actualizada: ' + err.message
                    });
                }
                
                res.json({
                    success: true,
                    data: row,
                    message: 'Frase actualizada correctamente'
                });
            });
        });
    });
});

// DELETE /api/quotes/:id - Eliminar frase
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            error: 'ID de frase inválido'
        });
    }
    
    // Verificar que la frase existe
    getDatabase().getQuoteById(parseInt(id), (err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error verificando frase: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'Frase no encontrada'
            });
        }
        
        db.db.run("DELETE FROM quotes WHERE id = ?", [parseInt(id)], function(err) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error eliminando frase: ' + err.message
                });
            }
            
            res.json({
                success: true,
                data: row,
                message: 'Frase eliminada correctamente'
            });
        });
    });
});

module.exports = router;