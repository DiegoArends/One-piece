import React from 'react';
import './InternalMenu.css';

function InternalMenu({ currentSection, onNavigate, onClose }) {
    const menuItems = [
        { id: 'quotes', label: 'Frase del Día', icon: '🗡️' },
        { id: 'todos', label: 'Lista de Tareas', icon: '📜' },
        { id: 'goals', label: 'Metas Semanales', icon: '🎯' },
        { id: 'treasure', label: 'Baúl del Nakama', icon: '💰' }
    ];

    return (
        <div className="internal-menu">
            <div className="internal-menu-header">
                <h3>🏴‍☠️ Navegación Pirata</h3>
                <button 
                    className="internal-menu-close"
                    onClick={onClose}
                    title="Cerrar"
                >
                    ☠️
                </button>
            </div>
            
            <div className="internal-menu-items">
                {menuItems.map(item => (
                    <button
                        key={item.id}
                        className={`internal-menu-item ${currentSection === item.id ? 'active' : ''}`}
                        onClick={() => onNavigate(item.id)}
                    >
                        <span className="menu-icon">{item.icon}</span>
                        <span className="menu-label">{item.label}</span>
                    </button>
                ))}
            </div>
            
            <div className="internal-menu-footer">
                <p>💡 Navega entre secciones sin cerrar</p>
            </div>
        </div>
    );
}

export default InternalMenu;
