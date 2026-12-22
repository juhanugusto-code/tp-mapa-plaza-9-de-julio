import './App.css'

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Plaza+9+de+Julio,+Salta,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed'

const MAP_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=Plaza+9+de+Julio,+Salta,+Argentina'

function App() {
  return (
    <main className="page">
      <section className="card">
        <header className="header">
          <div className="eyebrow">
            <span className="dot" aria-hidden="true" />
            <span>Grupo 2 · Salta, Argentina</span>
          </div>
          <h1>Plaza 9 de Julio</h1>
          <p className="subtitle">
            Ubicación histórica en el corazón de la Ciudad de Salta
          </p>
        </header>

        <div className="map-section">
          <div className="map-frame">
            <iframe
              title="Mapa interactivo de Plaza 9 de Julio, Salta"
              src={MAP_EMBED_URL}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <footer className="info-bar">
          <div className="info-item">
            <span className="info-label">Coordenadas</span>
            <span className="info-value">-24.7886, -65.4103</span>
          </div>

          <div className="info-divider" aria-hidden="true" />

          <div className="info-item">
            <span className="info-label">Entorno</span>
            <span className="info-value">Caseros, España, Mitre y Zuviría</span>
          </div>

          <a
            className="map-button"
            href={MAP_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir en Google Maps
            <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </section>
    </main>
  )
}

export default App
