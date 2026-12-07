import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Página no encontrada</h1>
        <p className="not-found-text">
          La ruta que buscas no existe en Kodigo Music.
        </p>
        <Link to="/" className="not-found-link">
          <span className="icon" aria-hidden="true">
            home
          </span>
          <span>Volver a Inicio</span>
        </Link>
      </div>
    </section>
  )
}

export default NotFound
