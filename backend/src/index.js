// src/index.js
const express = require('express');
const cors = require('cors');
const Database = require('./database/database');

// Importar rutas de módulos
const todosRoutes = require('./modules/todos/routes');
const quotesRoutes = require('./modules/dailyQuotes/routes');
const nakamaThoughtsRoutes = require('./modules/nakamaThoughts/routes');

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
            'POST /api/quotes': 'Crear nueva frase',
            'GET /api/daily-user-fruits/daily': 'Fruta de usuario del día',
            'GET /api/daily-user-fruits': 'Ver todas las frutas de usuario',
            'GET /api/nakama-thoughts': 'Ver todos los pensamientos/cartas',
            'GET /api/nakama-thoughts/:id': 'Ver un pensamiento/carta por ID',
            'POST /api/nakama-thoughts': 'Crear nuevo pensamiento/carta',
            'PUT /api/nakama-thoughts/:id': 'Actualizar pensamiento/carta',
            'DELETE /api/nakama-thoughts/:id': 'Eliminar pensamiento/carta'
        }
    });
});

// Usar rutas de módulos
app.use('/api/todos', todosRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/daily-user-fruits', require('./modules/dailyUserFruits/routes')(db)); // Usar rutas de frutas de usuario diarias
app.use('/api/nakama-thoughts', nakamaThoughtsRoutes(db));
// app.use('/api/goals', goalsRoutes); // Descomentar si se implementan las metas semanales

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