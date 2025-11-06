// src/database/database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
    constructor() {
        // Crear la base de datos en el directorio del proyecto
        this.dbPath = path.join(__dirname, 'one_piece.db');
        this.db = new sqlite3.Database(this.dbPath);
        
        console.log('🗄️ Base de datos SQLite inicializada:', this.dbPath);
        this.initTables();
    }

    // Inicializar las tablas
    initTables() {
        // Tabla para las frases de One Piece
        this.db.run(`
            CREATE TABLE IF NOT EXISTS quotes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT NOT NULL,
                author VARCHAR(100) NOT NULL,
                episode VARCHAR(100),
                character_type VARCHAR(50) DEFAULT 'protagonist',
                arc VARCHAR(100),
                is_favorite BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `, (err) => {
            if (err) {
                console.error('❌ Error creando tabla quotes:', err);
            } else {
                console.log('✅ Tabla quotes creada/verificada');
                this.seedQuotes(); // Poblar con datos iniciales
            }
        });

        // Tabla para los todos (migrar de memoria a BD)
        this.db.run(`
            CREATE TABLE IF NOT EXISTS todos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                completed BOOLEAN DEFAULT 0,
                priority VARCHAR(20) DEFAULT 'medium',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `, (err) => {
            if (err) {
                console.error('❌ Error creando tabla todos:', err);
            } else {
                console.log('✅ Tabla todos creada/verificada');
            }
        });

        // Tabla para los pensamientos/cartas del usuario (Nakama Thoughts)
        this.db.run(`
            CREATE TABLE IF NOT EXISTS nakama_thoughts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                content TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `, (err) => {
            if (err) {
                console.error('❌ Error creando tabla nakama_thoughts:', err);
            } else {
                console.log('✅ Tabla nakama_thoughts creada/verificada');
            }
        });
    }

    // Poblar la base de datos con frases iniciales
    seedQuotes() {
        const quotes = [
            {
                text: "¡No importa cuánto tiempo pase! ¡No importa qué tan fuerte sea el enemigo! ¡Nunca me rendiré!",
                author: "Monkey D. Luffy",
                episode: "Episodio 1",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡La libertad es lo más importante! ¡Nadie puede quitarme mi libertad!",
                author: "Monkey D. Luffy",
                episode: "Arco de Arlong",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡Soy el hombre que se convertirá en el Rey de los Piratas!",
                author: "Monkey D. Luffy",
                episode: "Episodio 1",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡No hay nada imposible! ¡Si tienes un sueño, lucha por él!",
                author: "Monkey D. Luffy",
                episode: "Arco de Arabasta",
                character_type: "protagonist",
                arc: "Grand Line"
            },
            {
                text: "¡Los nakamas son familia! ¡Nunca los abandonaré!",
                author: "Monkey D. Luffy",
                episode: "Arco de Enies Lobby",
                character_type: "protagonist",
                arc: "Grand Line"
            },
            {
                text: "¡Un hombre nunca debe perder su orgullo!",
                author: "Roronoa Zoro",
                episode: "Arco de Baratie",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡Navegaré por todos los mares del mundo!",
                author: "Nami",
                episode: "Arco de Arlong",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡Soy el mejor cocinero del mundo!",
                author: "Sanji",
                episode: "Arco de Baratie",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡Soy el mejor francotirador del mundo!",
                author: "Usopp",
                episode: "Arco de Syrup Village",
                character_type: "protagonist",
                arc: "East Blue"
            },
            {
                text: "¡La justicia absoluta es la justicia absoluta!",
                author: "Akainu",
                episode: "Marineford",
                character_type: "antagonist",
                arc: "Grand Line"
            },
            {
                text: "¡El poder de la amistad es más fuerte que cualquier fruta del diablo!",
                author: "Monkey D. Luffy",
                episode: "Arco de Impel Down",
                character_type: "protagonist",
                arc: "Grand Line"
            },
            {
                text: "¡Un verdadero hombre nunca abandona a sus amigos!",
                author: "Roronoa Zoro",
                episode: "Arco de Thriller Bark",
                character_type: "protagonist",
                arc: "Grand Line"
            }
        ];

        // Verificar si ya hay datos
        this.db.get("SELECT COUNT(*) as count FROM quotes", (err, row) => {
            if (err) {
                console.error('❌ Error verificando quotes:', err);
                return;
            }

            if (row.count === 0) {
                console.log('🌱 Poblando base de datos con frases iniciales...');
                
                const stmt = this.db.prepare(`
                    INSERT INTO quotes (text, author, episode, character_type, arc)
                    VALUES (?, ?, ?, ?, ?)
                `);

                quotes.forEach(quote => {
                    stmt.run([
                        quote.text,
                        quote.author,
                        quote.episode,
                        quote.character_type,
                        quote.arc
                    ]);
                });

                stmt.finalize();
                console.log(`✅ ${quotes.length} frases insertadas en la base de datos`);
            } else {
                console.log(`📚 Base de datos ya contiene ${row.count} frases`);
            }
        });
    }

    // Métodos para quotes
    getAllQuotes(callback) {
        this.db.all("SELECT * FROM quotes ORDER BY created_at DESC", callback);
    }

    getQuoteById(id, callback) {
        this.db.get("SELECT * FROM quotes WHERE id = ?", [id], callback);
    }

    // Obtener frase basada en el día del año
    getQuoteOfTheDay(callback) {
        // Primero verificar si hay frases disponibles
        this.db.get("SELECT COUNT(*) as count FROM quotes", (err, row) => {
            if (err) {
                return callback(err);
            }
            
            if (row.count === 0) {
                return callback(new Error('No hay frases disponibles'));
            }
            
            // Obtener frase basada en el día del año
            const today = new Date();
            const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
            
            // Usar el día del año como ID (ya que las frases están ordenadas por día)
            this.db.get(`
                SELECT * FROM quotes 
                WHERE id = ?
            `, [dayOfYear], callback);
        });
    }

    getRandomQuote(callback) {
        this.db.get("SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1", callback);
    }

    addQuote(quote, callback) {
        const { text, author, episode, character_type, arc } = quote;
        this.db.run(`
            INSERT INTO quotes (text, author, episode, character_type, arc)
            VALUES (?, ?, ?, ?, ?)
        `, [text, author, episode, character_type, arc], callback);
    }

    // Métodos para todos
    getAllTodos(callback) {
        this.db.all("SELECT * FROM todos ORDER BY created_at DESC", callback);
    }

    addTodo(todo, callback) {
        const { title, priority } = todo;
        this.db.run(`
            INSERT INTO todos (title, priority)
            VALUES (?, ?)
        `, [title, priority || 'medium'], callback);
    }

    updateTodo(id, updates, callback) {
        const { title, completed, priority } = updates;
        let query = "UPDATE todos SET updated_at = CURRENT_TIMESTAMP";
        let params = [];

        if (title !== undefined) {
            query += ", title = ?";
            params.push(title);
        }
        if (completed !== undefined) {
            query += ", completed = ?";
            params.push(completed);
        }
        if (priority !== undefined) {
            query += ", priority = ?";
            params.push(priority);
        }

        query += " WHERE id = ?";
        params.push(id);

        this.db.run(query, params, callback);
    }

    deleteTodo(id, callback) {
        this.db.run("DELETE FROM todos WHERE id = ?", [id], callback);
    }

    // Métodos para nakama_thoughts
    getAllNakamaThoughts(callback) {
        this.db.all("SELECT * FROM nakama_thoughts ORDER BY created_at DESC", callback);
    }

    getNakamaThoughtById(id, callback) {
        this.db.get("SELECT * FROM nakama_thoughts WHERE id = ?", [id], callback);
    }

    createNakamaThought(content, callback) {
        this.db.run(`
            INSERT INTO nakama_thoughts (content)
            VALUES (?)
        `, [content], callback);
    }

    updateNakamaThought(id, content, callback) {
        this.db.run(`
            UPDATE nakama_thoughts SET content = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `, [content, id], callback);
    }

    deleteNakamaThought(id, callback) {
        this.db.run("DELETE FROM nakama_thoughts WHERE id = ?", [id], callback);
    }

    // Métodos para user_fruits
    getDailyUserFruit(dayOfYear, callback) {
        this.db.get('SELECT * FROM user_fruits WHERE id = ?', [dayOfYear], callback);
    }

    getAllUserFruits(callback) {
        this.db.all('SELECT * FROM user_fruits', callback);
    }

    // Cerrar conexión
    close() {
        this.db.close((err) => {
            if (err) {
                console.error('❌ Error cerrando base de datos:', err);
            } else {
                console.log('✅ Base de datos cerrada correctamente');
            }
        });
    }
}

module.exports = Database;
