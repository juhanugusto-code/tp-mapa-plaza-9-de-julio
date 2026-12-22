import './App.css'

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Plaza+9+de+Julio,+Salta,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed'

function App() {
  return (
    <main className="page">
      <section className="card">
        <header className="header">
          <span className="badge">Grupo 2</span>
          <h1>Plaza 9 de Julio</h1>
          <p className="subtitle">Ciudad de Salta, Provincia de Salta, Argentina</p>
        </header>

        <div className="map-wrapper">
          <iframe
            title="Mapa de Plaza 9 de Julio, Salta"
            src={MAP_EMBED_URL}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <footer className="footer">
          <span>Ubicación central entre Caseros, España, Mitre y Zuviría</span>
        </footer>
      </section>
    </main>
  )
}

export default App
