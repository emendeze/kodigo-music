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
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [queue, setQueue] = useState([])
  const [history, setHistory] = useState([])

  const playSong = (song, nextQueue) => {
    if (!song?.previewUrl) return

    if (currentSong && currentSong.trackId !== song.trackId) {
      setHistory((prev) => [
        currentSong,
        ...prev.filter((item) => item.trackId !== currentSong.trackId),
      ])
    }

    if (Array.isArray(nextQueue) && nextQueue.length > 0) {
      setQueue(nextQueue.filter((item) => Boolean(item?.previewUrl)))
    } else {
      setQueue((prev) => {
        if (prev.some((item) => item.trackId === song.trackId)) {
          return prev
        }
        return [song, ...prev]
      })
    }

    setCurrentSong(song)
    setIsPlaying(true)
  }

  const handleTogglePlay = () => {
    if (!currentSong?.previewUrl) return
    setIsPlaying((prev) => !prev)
  }

  const handleNext = () => {
    if (!currentSong || queue.length === 0) {
      setIsPlaying(false)
      return
    }

    const index = queue.findIndex((item) => item.trackId === currentSong.trackId)
    if (index >= 0 && index + 1 < queue.length) {
      const nextSong = queue[index + 1]
      setHistory((prev) => [
        currentSong,
        ...prev.filter((item) => item.trackId !== currentSong.trackId),
      ])
      setCurrentSong(nextSong)
      setIsPlaying(true)
    } else {
      setIsPlaying(false)
    }
  }

  const handlePrev = () => {
    if (!currentSong || queue.length === 0) return

    const index = queue.findIndex((item) => item.trackId === currentSong.trackId)
    if (index > 0) {
      setCurrentSong(queue[index - 1])
      setIsPlaying(true)
    }
  }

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
                    onPlay={playSong}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/buscador"
                element={
                  <Search
                    onPlay={playSong}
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
                    onPlay={playSong}
                    onCreatePlaylist={handleCreatePlaylist}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/reproductor"
                element={
                  <Player
                    currentSong={currentSong}
                    isPlaying={isPlaying}
                    queue={queue}
                    history={history}
                    onTogglePlay={handleTogglePlay}
                    onPlay={playSong}
                  />
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
        <PlayerBar
          currentSong={currentSong}
          isPlaying={isPlaying}
          favorites={favorites}
          onTogglePlay={handleTogglePlay}
          onToggleFavorite={toggleFavorite}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </BrowserRouter>
  )
}

export default App
