// src/modules/todos/routes.js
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

// ===== RUTAS DEL MÓDULO TODOS =====

// GET /api/todos - Obtener todas las tareas
router.get('/', (req, res) => {
    const { completed, priority } = req.query;
    
    let query = "SELECT * FROM todos WHERE 1=1";
    let params = [];
    
    // Filtrar por completado si se especifica
    if (completed !== undefined) {
        query += " AND completed = ?";
        params.push(completed === 'true' ? 1 : 0);
    }
    
    // Filtrar por prioridad si se especifica
    if (priority) {
        query += " AND priority = ?";
        params.push(priority);
    }
    
    query += " ORDER BY created_at DESC";
    
    getDatabase().db.all(query, params, (err, rows) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error obteniendo aventuras: ' + err.message
            });
        }
        
        res.json({
            success: true,
            data: rows,
            count: rows.length,
            filters: { completed, priority }
        });
    });
});

// POST /api/todos - Crear nueva tarea
router.post('/', (req, res) => {
    const { title, priority = 'medium' } = req.body;
    
    if (!title || title.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'El título de la aventura es requerido'
        });
    }
    
    getDatabase().addTodo({ title: title.trim(), priority }, function(err) {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error creando aventura: ' + err.message
            });
        }
        
        // Obtener la aventura creada con su ID
        getDatabase().db.get("SELECT * FROM todos WHERE id = ?", [this.lastID], (err, row) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error obteniendo aventura creada: ' + err.message
                });
            }
            
            res.status(201).json({
                success: true,
                data: row,
                message: '¡Nueva aventura agregada al log!'
            });
        });
    });
});

// PUT /api/todos/update - Actualizar tarea (mantener compatibilidad con frontend)
router.put('/update', (req, res) => {
    const { id, title, completed, priority } = req.body;
    
    if (!id) {
        return res.status(400).json({
            success: false,
            error: 'ID es requerido'
        });
    }
    
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (completed !== undefined) updates.completed = completed;
    if (priority !== undefined) updates.priority = priority;
    
    getDatabase().updateTodo(parseInt(id), updates, function(err) {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error actualizando aventura: ' + err.message
            });
        }
        
        // Obtener la aventura actualizada
        getDatabase().db.get("SELECT * FROM todos WHERE id = ?", [parseInt(id)], (err, row) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error obteniendo aventura actualizada: ' + err.message
                });
            }
            
            if (!row) {
                return res.status(404).json({
                    success: false,
                    error: 'Aventura no encontrada'
                });
            }
            
            res.json({
                success: true,
                data: row,
                message: completed ? '¡Aventura completada!' : 'Aventura actualizada'
            });
        });
    });
});

// DELETE /api/todos/delete - Eliminar tarea (mantener compatibilidad con frontend)
router.delete('/delete', (req, res) => {
    const { id } = req.body;
    
    if (!id) {
        return res.status(400).json({
            success: false,
            error: 'ID es requerido'
        });
    }
    
    // Verificar que la aventura existe
    db.db.get("SELECT * FROM todos WHERE id = ?", [parseInt(id)], (err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Error verificando aventura: ' + err.message
            });
        }
        
        if (!row) {
            return res.status(404).json({
                success: false,
                error: 'Aventura no encontrada'
            });
        }
        
        getDatabase().deleteTodo(parseInt(id), function(err) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error eliminando aventura: ' + err.message
                });
            }
            
            res.json({
                success: true,
                data: row,
                message: 'Aventura eliminada del log'
            });
        });
    });
});

module.exports = router;