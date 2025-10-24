const getDailyUserFruit = (dbInstance) => (req, res) => {
    const today = new Date();
    dbInstance.db.get("SELECT COUNT(*) as count FROM user_fruits", (err, result) => {
        if (err) {
            console.error('[DailyUserFruits Controller] Error al contar frutas:', err);
            return res.status(500).json({ success: false, error: 'Error interno del servidor.' });
        }
        const totalFruits = result.count;
        if (totalFruits === 0) {
            return res.status(404).json({ success: false, error: 'No hay frutas de usuario disponibles.' });
        }
        const dayOfYear = (Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24) % totalFruits) + 1;
        console.log(`[DailyUserFruits Controller] Calculando fruta de usuario para el día: ${dayOfYear} (de ${totalFruits} frutas)`);
        dbInstance.getDailyUserFruit(dayOfYear, (err, row) => {
            if (err) {
                console.error('[DailyUserFruits Controller] Error en la consulta a la BD:', err);
                res.status(500).json({ success: false, error: err.message });
                return;
            }
            if (row) {
                console.log('[DailyUserFruits Controller] Fruta de usuario encontrada:', row);
                res.json({ success: true, data: row });
            } else {
                console.log('[DailyUserFruits Controller] No se encontró fruta de usuario para el ID:', dayOfYear);
                res.status(404).json({ success: false, error: 'No se encontró fruta de usuario para el día actual.' });
            }
        });
    });
};

const getAllUserFruits = (dbInstance) => (req, res) => {
    dbInstance.getAllUserFruits((err, rows) => {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        res.json({ success: true, data: rows });
    });
};

module.exports = {
    getDailyUserFruit,
    getAllUserFruits
};
