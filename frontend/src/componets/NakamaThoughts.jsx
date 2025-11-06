import React, { useState, useEffect } from 'react';
import './NakamaThoughts.css';

const API_URL = 'http://localhost:4000/api/nakama-thoughts';

const NakamaThoughts = () => {
    const [thought, setThought] = useState('');
    const [thoughtsList, setThoughtsList] = useState([]);
    const [editingThoughtId, setEditingThoughtId] = useState(null);

    useEffect(() => {
        fetchThoughts();
    }, []);

    const fetchThoughts = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setThoughtsList(data);
        } catch (error) {
            console.error("Error al obtener los pensamientos/cartas:", error);
        }
    };

    const handleSaveThought = async () => {
        if (!thought.trim()) return;

        try {
            let response;
            if (editingThoughtId) {
                response = await fetch(`${API_URL}/${editingThoughtId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ content: thought }),
                });
            } else {
                response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ content: thought }),
                });
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setThought('');
            setEditingThoughtId(null);
            fetchThoughts();
        } catch (error) {
            console.error("Error al guardar el pensamiento/carta:", error);
        }
    };

    const handleEditClick = (id, content) => {
        setThought(content);
        setEditingThoughtId(id);
    };

    const handleDeleteThought = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            fetchThoughts();
        } catch (error) {
            console.error("Error al eliminar el pensamiento/carta:", error);
        }
    };

    const handleDownloadImage = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}/image`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `nakama_thought_${id}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error al descargar la imagen:", error);
        }
    };

    return (
        <div className="nakama-thoughts-container">
            <h2>El Baúl de Nakama</h2>
            <textarea
                className="nakama-thoughts-textarea"
                placeholder="Escribe tus pensamientos o una carta aquí..."
                value={thought}
                onChange={(e) => setThought(e.target.value)}
            ></textarea>
            <button className="nakama-thoughts-button" onClick={handleSaveThought}>
                {editingThoughtId ? 'Actualizar Pensamiento' : 'Guardar Pensamiento'}
            </button>

            <div className="nakama-thoughts-list">
                {thoughtsList.map((item) => (
                    <div key={item.id} className="nakama-thought-item">
                        <div className="nakama-thought-content">
                            <p>{item.content}</p>
                            <p className="nakama-thought-date">Guardado el: {new Date(item.created_at).toLocaleDateString()}</p>
                        </div>
                        <div className="nakama-thought-actions">
                            <button onClick={() => handleEditClick(item.id, item.content)}>Editar</button>
                            <button onClick={() => handleDeleteThought(item.id)}>Eliminar</button>
                            <button onClick={() => handleDownloadImage(item.id)}>Descargar como imagen</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NakamaThoughts;
