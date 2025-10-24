import './inicio.css';
import background from '../assets/background.webp';
import titulo from '../assets/Titulo.png';
import { useState } from 'react';
import TodoList from '../componets/Todo'; // ← Importar TodoList
import DailyQuote from '../componets/DailyQuote'; // ← Importar DailyQuote
import InternalMenu from '../componets/InternalMenu'; // ← Importar InternalMenu
import PlaceholderSection from '../componets/PlaceholderSection'; // ← Importar PlaceholderSection

function Inicio() {
  const [currentSection, setCurrentSection] = useState(null); // ← Estado para sección actual
  
  // Función para abrir una sección
  const openSection = (sectionId) => {
    setCurrentSection(sectionId);
  };
  
  // Función para navegar entre secciones
  const navigateToSection = (sectionId) => {
    setCurrentSection(sectionId);
  };
  
  // Función para cerrar sección
  const closeSection = () => {
    setCurrentSection(null);
  };
  
  // Función para renderizar el contenido de la sección actual
  const renderSectionContent = () => {
    switch (currentSection) {
      case 'quotes':
        return <DailyQuote />;
      case 'todos':
        return <TodoList />;
      case 'goals':
        return (
          <PlaceholderSection 
            title="Metas Semanales"
            icon="🎯"
            description="Establece y sigue tus objetivos semanales como un verdadero pirata"
          />
        );
      case 'treasure':
        return (
          <PlaceholderSection 
            title="Baúl del Nakama"
            icon="💰"
            description="Guarda tus tesoros y logros más preciados"
          />
        );
      default:
        return null;
    }
  };
  return (
    <div className="layout">

      <div className="container">
        <img src={background} alt="background" className="background" />
        <a href="#inicio" className="titulo">
          <img src={titulo} alt="titulo" className="titulo" />
        </a>
        {/* Menú principal vertical siempre visible */}
        <nav className="main-vertical-menu" aria-label="Menú principal">
          <div className="main-menu-header">
            <h2>🏴‍☠️ ONE NAKAMA</h2>
          </div>
          
          <div className="main-menu-items">
            <button 
              onClick={() => openSection('quotes')} 
              className={`main-menu-item ${currentSection === 'quotes' ? 'active' : ''}`}
            >
              <span className="menu-icon">🗡️</span>
              <span className="menu-label">Frase del Día</span>
            </button>

            <button 
              onClick={() => openSection('todos')} 
              className={`main-menu-item ${currentSection === 'todos' ? 'active' : ''}`}
            >
              <span className="menu-icon">📜</span>
              <span className="menu-label">Lista de Tareas</span>
            </button>
            
            <button 
              onClick={() => openSection('goals')} 
              className={`main-menu-item ${currentSection === 'goals' ? 'active' : ''}`}
            >
              <span className="menu-icon">🎯</span>
              <span className="menu-label">Metas Semanales</span>
            </button>
            
            <button 
              onClick={() => openSection('treasure')} 
              className={`main-menu-item ${currentSection === 'treasure' ? 'active' : ''}`}
            >
              <span className="menu-icon">💰</span>
              <span className="menu-label">Baúl del Nakama</span>
            </button>
          </div>
        </nav>

        {/* Modal con menú interno y contenido */}
        {currentSection && (
          <div className="todo-modal">
            <div className="todo-modal-content">
              
              <InternalMenu 
                currentSection={currentSection}
                onNavigate={navigateToSection}
                onClose={closeSection}
              />
              
              {renderSectionContent()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Inicio;
