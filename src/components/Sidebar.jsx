import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', icon: 'home', end: true },
  { to: '/buscador', label: 'Buscador', icon: 'search' },
  { to: '/biblioteca', label: 'Biblioteca', icon: 'library_music' },
  { to: '/reproductor', label: 'Reproductor', icon: 'graphic_eq' },
]

function Sidebar({ playlists = [] }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo" aria-hidden="true">
          <span className="icon">album</span>
        </span>
        <span className="sidebar-title">Kodigo Music</span>
      </div>

      <nav className="sidebar-nav" aria-label="Navegación principal">
        {NAV_ITEMS.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span className="icon" aria-hidden="true">
              {icon}
            </span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-playlists">
        <h2 className="sidebar-section-title">Tus playlists</h2>
        <ul className="sidebar-playlist-list">
          {playlists.map((playlist) => (
            <li key={playlist.id} className="sidebar-playlist-item">
              <span className="icon sidebar-playlist-icon" aria-hidden="true">
                queue_music
              </span>
              <span>{playlist.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
