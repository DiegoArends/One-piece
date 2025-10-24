import React, { useState, useEffect } from 'react';
import './DailyUserFruit.css';

const DailyUserFruit = () => {
    const [userFruit, setUserFruit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDailyUserFruit();
    }, []);

    const fetchDailyUserFruit = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:4000/api/daily-user-fruits/daily');
            const data = await response.json();

            if (data.success) {
                setUserFruit(data.data);
            } else {
                setError(data.error);
            }
        } catch (err) {
            console.error('Error fetching daily user fruit:', err);
            setError('Error de conexión al cargar la fruta del diablo diaria.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="daily-user-fruit-container">Cargando fruta del diablo...</div>;
    }

    if (error) {
        return <div className="daily-user-fruit-container error">Error: {error}</div>;
    }

    return (
        <div className="daily-user-fruit-container">
            <h2>¡Tu fruta del diablo de hoy es:</h2>
            {userFruit ? (
                <div className="daily-user-fruit-card">
                    <h3>{userFruit.name}</h3>
                    {userFruit.japanese_name && <p className="japanese-name">({userFruit.japanese_name})</p>}
                    <p>Habilidad: {userFruit.ability}</p>
                </div>
            ) : (
                <p>No se encontró ninguna fruta de usuario para hoy.</p>
            )}
        </div>
    );
};

export default DailyUserFruit;
