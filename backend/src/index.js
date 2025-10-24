// src/index.js
const express = require('express');
const cors = require('cors');
const Database = require('./database/database');

// Importar rutas de módulos
const todosRoutes = require('./modules/todos/routes');
const quotesRoutes = require('./modules/dailyQuotes/routes');

console.log('Iniciando servidor One Piece...');

const app = express();
const PORT = 4000;

// Inicializar base de datos
const db = new Database();

// Middlewares básicos
app.use(cors());
app.use(express.json());

// ===== RUTAS =====

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: 'One Piece Backend Online! 🏴‍☠️',
        status: 'ok',
        version: '2.0.0',
        database: 'SQLite',
        endpoints: {
            'GET /api/todos': 'Ver todas las aventuras',
            'POST /api/todos': 'Crear nueva aventura',
            'GET /api/quotes': 'Ver todas las frases',
            'GET /api/quotes/daily': 'Frase del día',
            'GET /api/quotes/random': 'Frase aleatoria',
            'POST /api/quotes': 'Crear nueva frase'
        }
    });
});

// Usar rutas de módulos
app.use('/api/todos', todosRoutes);
app.use('/api/quotes', quotesRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚢 Servidor navegando en http://localhost:${PORT}`);
    console.log(`🗄️ Base de datos SQLite conectada`);
});

// Manejo de cierre graceful
process.on('SIGINT', () => {
    console.log('\n🛑 Cerrando servidor...');
    db.close();
    process.exit(0);
});