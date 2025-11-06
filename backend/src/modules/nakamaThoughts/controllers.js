const getAllNakamaThoughts = (db) => (req, res) => {
    db.getAllNakamaThoughts((err, thoughts) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(thoughts);
    });
};

const getNakamaThoughtById = (db) => (req, res) => {
    const { id } = req.params;
    db.getNakamaThoughtById(id, (err, thought) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!thought) {
            return res.status(404).json({ message: 'Pensamiento/carta no encontrado' });
        }
        res.json(thought);
    });
};

const createNakamaThought = (db) => (req, res) => {
    const { content } = req.body;
    if (!content) {
        return res.status(400).json({ error: 'El contenido del pensamiento/carta no puede estar vacío' });
    }
    db.createNakamaThought(content, (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'Pensamiento/carta creado correctamente' });
    });
};

const updateNakamaThought = (db) => (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    if (!content) {
        return res.status(400).json({ error: 'El contenido del pensamiento/carta no puede estar vacío' });
    }
    db.updateNakamaThought(id, content, (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Pensamiento/carta actualizado correctamente' });
    });
};

const deleteNakamaThought = (db) => (req, res) => {
    const { id } = req.params;
    db.deleteNakamaThought(id, (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Pensamiento/carta eliminado correctamente' });
    });
};

const nodeHtmlToImage = require('node-html-to-image');

const downloadThoughtAsImage = (db) => (req, res) => {
    const { id } = req.params;

    db.getNakamaThoughtById(id, async (err, thought) => {
        if (err) {
            console.error("Error al obtener pensamiento para imagen:", err);
            return res.status(500).json({ error: err.message });
        }
        if (!thought) {
            return res.status(404).json({ message: 'Pensamiento/carta no encontrado' });
        }

        const formattedDate = new Date(thought.created_at).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        const htmlContent = `
            <div style="
                font-family: 'Arial', sans-serif;
                padding: 30px;
                background: linear-gradient(135deg, rgba(0, 48, 92, 0.95) 0%, rgba(0, 84, 133, 0.9) 50%, rgba(0, 120, 180, 0.85) 100%);
                border: 3px solid #ffe5ac;
                border-radius: 30px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                color: white;
                max-width: 500px;
                margin: 0 auto;
                text-align: center;
                position: relative;
                overflow: hidden;
            ">
                <h2 style="
                    color: #ffe5ac;
                    font-size: 2em;
                    margin-bottom: 15px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
                ">El Baúl de Nakama</h2>
                <div style="
                    background-color: rgba(0, 0, 0, 0.4);
                    padding: 20px;
                    border-radius: 15px;
                    border: 2px solid #ffe5ac;
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                    margin-top: 15px;
                ">
                    <p style="
                        font-size: 1.3em;
                        line-height: 1.6;
                        color: #ffffff;
                        margin-bottom: 10px;
                    ">${thought.content}</p>
                    <p style="
                        font-size: 0.85em;
                        color: #b8d4f0;
                        font-style: italic;
                    ">Guardado el: ${formattedDate}</p>
                </div>
            </div>
        `;

        try {
            const image = await nodeHtmlToImage({
                html: htmlContent,
                quality: 100,
                type: 'png',
                selector: 'body',
                puppeteerArgs: {
                    args: ['--no-sandbox', '--disable-setuid-sandbox'],
                },
            });

            res.writeHead(200, { 'Content-Type': 'image/png' });
            res.end(image, 'binary');
        } catch (imageErr) {
            console.error("Error al generar la imagen:", imageErr);
            res.status(500).json({ error: 'Error al generar la imagen' });
        }
    });
};

module.exports = {
    getAllNakamaThoughts,
    getNakamaThoughtById,
    createNakamaThought,
    updateNakamaThought,
    deleteNakamaThought,
    downloadThoughtAsImage,
};
