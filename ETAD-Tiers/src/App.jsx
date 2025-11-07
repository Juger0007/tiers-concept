import { useState } from "react";
import PresentationSlides from "./components/PresentationSlides";
import { presentationConfig } from "./config/presentationConfig";
import "./App.css";

function App() {
  const [showPresentation, setShowPresentation] = useState(false);

  if (showPresentation) {
    return <PresentationSlides slidesConfig={presentationConfig} />;
  }

  return (
    <div className="app-container">
      <div className="welcome-screen">
        <h1>ETAD Tiers Dashboard</h1>
        <h2>Sistema de Presentaciones Dinámicas</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>🖼️ Media Slides</h3>
            <p>Slides con imágenes y videos para contenido multimedia</p>
          </div>

          <div className="feature-card">
            <h3>🎨 Custom Slides</h3>
            <p>Slides completamente personalizables con contenido variable</p>
          </div>

          <div className="feature-card">
            <h3>📊 Data Slides</h3>
            <p>Slides con 2 gráficas superiores y tabla de datos inferior</p>
          </div>
        </div>

        <div className="controls">
          <button
            className="start-button"
            onClick={() => setShowPresentation(true)}
          >
            🚀 Iniciar Presentación
          </button>
        </div>

        <div className="info-section">
          <h3>Controles de Navegación:</h3>
          <ul>
            <li>
              <strong>→ / Espacio:</strong> Siguiente slide
            </li>
            <li>
              <strong>←:</strong> Slide anterior
            </li>
            <li>
              <strong>F11 / F:</strong> Pantalla completa
            </li>
            <li>
              <strong>Escape:</strong> Salir de pantalla completa
            </li>
            <li>
              <strong>Clic en números:</strong> Ir a slide específico
            </li>
          </ul>
        </div>

        <div className="config-info">
          <h3>Configuración de Slides:</h3>
          <p>
            Los slides se configuran en{" "}
            <code>src/config/presentationConfig.js</code>
          </p>
          <p>Puedes personalizar:</p>
          <ul>
            <li>Tipos de contenido (media, custom, data)</li>
            <li>Estilos y temas</li>
            <li>Datos de gráficas y tablas</li>
            <li>Transiciones y animaciones</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
