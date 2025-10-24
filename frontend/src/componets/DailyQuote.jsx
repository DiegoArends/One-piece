import React, { useState, useEffect } from 'react';
import './DailyQuote.css';

const API_URL = 'http://localhost:4000/api/quotes';

function DailyQuote() {
    const [currentQuote, setCurrentQuote] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    // Obtener la frase del día desde la API
    useEffect(() => {
        fetchDailyQuote();
    }, []);

    const fetchDailyQuote = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/daily`);
            const data = await response.json();
            
            if (data.success) {
                setCurrentQuote(data.data);
                // Animación de aparición
                setTimeout(() => setIsVisible(true), 100);
            } else {
                console.error('Error obteniendo frase del día:', data.error);
                // Fallback a frase por defecto
                setCurrentQuote({
                    text: "¡No importa cuánto tiempo pase! ¡No importa qué tan fuerte sea el enemigo! ¡Nunca me rendiré!",
                    author: "Monkey D. Luffy",
                    episode: "Episodio 1"
                });
                setTimeout(() => setIsVisible(true), 100);
            }
        } catch (error) {
            console.error('Error de conexión:', error);
            // Fallback a frase por defecto
            setCurrentQuote({
                text: "¡No importa cuánto tiempo pase! ¡No importa qué tan fuerte sea el enemigo! ¡Nunca me rendiré!",
                author: "Monkey D. Luffy",
                episode: "Episodio 1"
            });
            setTimeout(() => setIsVisible(true), 100);
        } finally {
            setLoading(false);
        }
    };

    const getNewQuote = async () => {
        try {
            setIsVisible(false);
            setLoading(true);
            
            const response = await fetch(`${API_URL}/random`);
            const data = await response.json();
            
            if (data.success) {
                setCurrentQuote(data.data);
                setTimeout(() => setIsVisible(true), 100);
            } else {
                console.error('Error obteniendo frase aleatoria:', data.error);
            }
        } catch (error) {
            console.error('Error de conexión:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading && !currentQuote) {
        return (
            <div className="quote-container">
                <div className="loading">Cargando sabiduría pirata...</div>
            </div>
        );
    }

    if (!currentQuote) {
        return (
            <div className="quote-container">
                <div className="loading">No hay frases disponibles</div>
            </div>
        );
    }

    return (
        <div className="quote-container">
            <div className="quote-header">
                <h2>🗡️ Frase del Día Pirata</h2>
                <p>Sabiduría de los Grandes Mares</p>
            </div>

            <div className={`quote-content ${isVisible ? 'visible' : ''}`}>
                <div className="quote-text">
                    "{currentQuote.text}"
                </div>
                
                <div className="quote-author">
                    <span className="author-name">— {currentQuote.author}</span>
                    <span className="episode-info">{currentQuote.episode}</span>
                    {currentQuote.arc && (
                        <span className="arc-info">Arco: {currentQuote.arc}</span>
                    )}
                </div>
            </div>

           {/*  <div className="quote-actions">
                <button 
                    onClick={getNewQuote}
                    className="quote-btn-new"
                    disabled=
                    
                    {loading}              >
                    {loading ? '🎲 Cargando...' : '🎲 Nueva Frase'}
                </button>  
                
                <div className="quote-info">
                    <p>💡 Esta frase cambia cada día</p>
                </div>
            </div>*/}
        </div>
    );
}

export default DailyQuote;
