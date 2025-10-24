// scripts/updateDatabase.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Leer el archivo SQL generado
const sqlFile = path.join(__dirname, 'quotes_365.sql');
const sqlContent = fs.readFileSync(sqlFile, 'utf8');

// Conectar a la base de datos
const dbPath = path.join(__dirname, '..', 'src', 'database', 'one_piece.db');
const db = new sqlite3.Database(dbPath);

console.log('🗄️ Actualizando base de datos con 365 frases...');
console.log('📁 Base de datos:', dbPath);

db.serialize(() => {
    // Eliminar la tabla monthly_goals si existía
    db.run(`DROP TABLE IF EXISTS monthly_goals`, (err) => {
        if (err) {
            console.error('❌ Error eliminando tabla monthly_goals:', err);
        } else {
            console.log('✅ Tabla monthly_goals eliminada si existía.');
        }
    });

    db.run(`DROP TABLE IF EXISTS calendar_events`, (err) => {
        if (err) {
            console.error('❌ Error eliminando tabla calendar_events:', err);
        } else {
            console.log('✅ Tabla calendar_events eliminada si existía.');
        }
    });

    db.run(`DROP TABLE IF EXISTS devil_fruits`, (err) => {
        if (err) {
            console.error('❌ Error eliminando tabla devil_fruits:', err);
        } else {
            console.log('✅ Tabla devil_fruits eliminada si existía.');
        }
    });

    db.run(`DROP TABLE IF EXISTS user_fruits`, (err) => {
        if (err) {
            console.error('❌ Error eliminando tabla user_fruits:', err);
        } else {
            console.log('✅ Tabla user_fruits eliminada si existía (para recrear con nuevo esquema).');
        }
    });

    db.run(`
        CREATE TABLE IF NOT EXISTS user_fruits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            ability TEXT NOT NULL,
            japanese_name TEXT
        )
    `, (err) => {
        if (err) {
            console.error('❌ Error creando tabla user_fruits:', err);
        } else {
            console.log('✅ Tabla user_fruits asegurada.');
        }
    });

    db.run('DELETE FROM user_fruits', (err) => {
        if (err) {
            console.error('❌ Error limpiando tabla user_fruits:', err);
            return;
        }
        console.log('🧹 Tabla user_fruits limpiada');
    });

    // Insertar las frutas de usuario
    const dailyUserFruitsSqlFile = path.join(__dirname, 'daily_user_fruits_data.sql');
    const dailyUserFruitsSqlContent = fs.readFileSync(dailyUserFruitsSqlFile, 'utf8');
    db.exec(dailyUserFruitsSqlContent, (err) => {
        if (err) {
            console.error('❌ Error insertando frutas de usuario:', err);
        } else {
            console.log('✅ Frutas de usuario insertadas correctamente.');
        }
    });

    // Limpiar tabla existente
    db.run('DELETE FROM quotes', (err) => {
        if (err) {
            console.error('❌ Error limpiando tabla:', err);
            return;
        }
        
        console.log('🧹 Tabla quotes limpiada');
        
        // Insertar las 365 frases
        db.exec(sqlContent, (err) => {
            if (err) {
                console.error('❌ Error insertando frases:', err);
                return;
            }
            
            console.log('✅ 365 frases insertadas correctamente');
            
            // Verificar la inserción
            db.get('SELECT COUNT(*) as count FROM quotes', (err, row) => {
                if (err) {
                    console.error('❌ Error verificando:', err);
                    return;
                }
                
                console.log(`📊 Total de frases en la base de datos: ${row.count}`);
                
                // Mostrar la frase del día actual
                const today = new Date();
                const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
                
                db.get('SELECT * FROM quotes WHERE id = ?', [dayOfYear], (err, row) => {
                    if (err) {
                        console.error('❌ Error obteniendo frase del día:', err);
                        return;
                    }
                    
                    if (row) {
                        console.log('\n🗡️ Frase del día actual:');
                        console.log(`📅 Día ${dayOfYear} del año ${today.getFullYear()}`);
                        console.log(`"${row.text}"`);
                        console.log(`— ${row.author}`);
                        console.log(`📺 ${row.episode} | 🏴‍☠️ ${row.arc}`);
                    } else {
                        console.log('❌ No se encontró frase para el día actual');
                    }
                    
                    // Cerrar conexión
                    db.close((err) => {
                        if (err) {
                            console.error('❌ Error cerrando base de datos:', err);
                        } else {
                            console.log('\n✅ Base de datos actualizada y cerrada correctamente');
                            console.log('🚀 ¡Listo para usar!');
                        }
                    });
                });
            });
        });
    });
});
