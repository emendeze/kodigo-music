import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import PlayerBar from './components/PlayerBar.jsx'
import Home from './pages/Home.jsx'
import Search from './pages/Search.jsx'
import Library from './pages/Library.jsx'
import Player from './pages/Player.jsx'
import NotFound from './pages/NotFound.jsx'

const INITIAL_PLAYLISTS = [
  {
    id: 'pl-1',
    name: 'Mañanas de Café',
    description: 'Bossa nova, folk acústico y jazz suave para empezar la jornada.',
    genre: 'Indie Folk',
    songs: [],
  },
  {
    id: 'pl-2',
    name: 'Vinilo & Bossa',
    description: 'Clásicos brasileños y grabaciones analógicas de estudio.',
    genre: 'Jazz & Bossa Nova',
    songs: [],
  },
  {
    id: 'pl-3',
    name: 'Sesión Nocturna',
    description: 'Electrónica orgánica, ambient y downtempo para concentración.',
    genre: 'Electrónica',
    songs: [],
  },
]

function App() {
  const [playlists, setPlaylists] = useState(INITIAL_PLAYLISTS)
  const [favorites, setFavorites] = useState([])

  const handleCreatePlaylist = ({ name, description }) => {
    const newPlaylist = {
      id: `pl-${Date.now()}`,
      name,
      description,
      songs: [],
    }
    setPlaylists((prev) => [newPlaylist, ...prev])
  }

  const toggleFavorite = (song) => {
    if (!song) return
    setFavorites((prev) => {
      const exists = prev.some((item) => item.trackId === song.trackId)
      if (exists) {
        return prev.filter((item) => item.trackId !== song.trackId)
      }
      return [song, ...prev]
    })
  }

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar playlists={playlists} />
        <div className="app-content">
          <Topbar />
          <main className="app-main">
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/buscador"
                element={
                  <Search
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/biblioteca"
                element={
                  <Library
                    playlists={playlists}
                    favorites={favorites}
                    onCreatePlaylist={handleCreatePlaylist}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route path="/reproductor" element={<Player />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
        <PlayerBar favorites={favorites} onToggleFavorite={toggleFavorite} />
      </div>
    </BrowserRouter>
  )
}

export default App
