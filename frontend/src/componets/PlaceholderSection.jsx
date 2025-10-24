import React from 'react';
import './PlaceholderSection.css';

function PlaceholderSection({ title, icon, description, comingSoon = true }) {
    return (
        <div className="placeholder-section">
            <div className="placeholder-header">
                <span className="placeholder-icon">{icon}</span>
                <h2>{title}</h2>
            </div>
            
            <div className="placeholder-content">
                <p className="placeholder-description">{description}</p>
                
                {comingSoon && (
                    <div className="coming-soon">
                        <div className="coming-soon-icon">🚧</div>
                        <h3>¡Próximamente!</h3>
                        <p>Esta sección está en desarrollo</p>
                        <div className="progress-bar">
                            <div className="progress-fill"></div>
                        </div>
                        <p className="progress-text">En construcción...</p>
                    </div>
                )}
            </div>
            
            <div className="placeholder-footer">
                <p>💡 Usa el menú de navegación para cambiar de sección</p>
            </div>
        </div>
    );
}

export default PlaceholderSection;
