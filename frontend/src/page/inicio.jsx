import './inicio.css';
import background from '../assets/background.webp';
import titulo from '../assets/Titulo.png';
import sombreroLuffy from '../assets/sombrero de luffy.png'; // ← Importar imagen del sombrero de Luffy
import { useState } from 'react';
import TodoList from '../componets/Todo'; // ← Importar TodoList
import DailyQuote from '../componets/DailyQuote'; // ← Importar DailyQuote
import InternalMenu from '../componets/InternalMenu'; // ← Importar InternalMenu
import PlaceholderSection from '../componets/PlaceholderSection'; // ← Importar PlaceholderSection
import DailyUserFruit from '../componets/DailyUserFruit'; // ← Importar DailyUserFruit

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
      case 'dailyUserFruit':
        return <DailyUserFruit />;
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
          <img src={sombreroLuffy} alt="Sombrero de Luffy" className="luffy-sombrero-icon" /> 
            <h2>ONE NAKAMA</h2>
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
              onClick={() => openSection('dailyUserFruit')} 
              className={`main-menu-item ${currentSection === 'dailyUserFruit' ? 'active' : ''}`}
            >
              <span className="menu-icon">🍇</span>
              <span className="menu-label">Fruta de Usuario</span>
            </button>

            <button 
              onClick={() => openSection('todos')} 
              className={`main-menu-item ${currentSection === 'todos' ? 'active' : ''}`}
            >
              <span className="menu-icon">📜</span>
              <span className="menu-label">Lista de Tareas</span>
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
