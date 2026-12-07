import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Topbar.css'

function Topbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/buscador?q=${encodeURIComponent(trimmed)}` : '/buscador')
  }

  return (
    <header className="topbar">
      <form className="topbar-search" role="search" onSubmit={handleSubmit}>
        <input
          type="search"
          className="topbar-input"
          placeholder="Buscar artistas, álbumes o géneros..."
          aria-label="Buscar canciones, artistas o géneros"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button
          type="submit"
          className="topbar-search-btn"
          aria-label="Buscar"
        >
          <span className="icon" aria-hidden="true">
            search
          </span>
        </button>
      </form>

      <button type="button" className="topbar-profile">
        <span className="topbar-avatar" aria-hidden="true">
          <span className="icon">person</span>
        </span>
        <span className="topbar-profile-name">Usuario</span>
      </button>
    </header>
  )
}

export default Topbar
