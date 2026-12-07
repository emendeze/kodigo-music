import { useState } from 'react'
import { useSongs } from '../hooks/useSongs.js'
import SongCard from '../components/SongCard.jsx'
import SongRow from '../components/SongRow.jsx'
import './Home.css'

const GENRES = [
  { id: 'todos', label: 'Todos', term: 'indie pop' },
  { id: 'indie-folk', label: 'Indie Folk', term: 'indie folk' },
  { id: 'jazz-soul', label: 'Jazz & Soul', term: 'jazz soul' },
  { id: 'electronica', label: 'Electrónica', term: 'electronic' },
]

function Home({ onPlay, favorites = [], onToggleFavorite }) {
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0])
  const { songs, isLoading, error } = useSongs(selectedGenre.term)

  const recentSongs = songs.slice(0, 4)
  const trendingSongs = songs.length > 4 ? songs.slice(4, 12) : songs

  return (
    <div className="home">
      <section className="home-hero">
        <h1 className="home-title">Descubre tu próxima escucha</h1>
        <p className="home-subtitle">
          Explora lanzamientos recientes y pistas en tendencia por género.
        </p>

        <div className="home-chips" role="group" aria-label="Filtrar por género">
          {GENRES.map((genre) => {
            const isActive = genre.id === selectedGenre.id
            return (
              <button
                key={genre.id}
                type="button"
                className={isActive ? 'home-chip active' : 'home-chip'}
                aria-pressed={isActive}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre.label}
              </button>
            )
          })}
        </div>
      </section>

      {isLoading && (
        <div className="home-status" role="status">
          <span className="icon" aria-hidden="true">
            hourglass_top
          </span>
          <p>Cargando canciones...</p>
        </div>
      )}

      {!isLoading && error && (
        <div className="home-status home-status-error" role="alert">
          <span className="icon" aria-hidden="true">
            error
          </span>
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && songs.length === 0 && (
        <div className="home-status" role="status">
          <span className="icon" aria-hidden="true">
            music_off
          </span>
          <p>No se encontraron canciones para este género.</p>
        </div>
      )}

      {!isLoading && !error && songs.length > 0 && (
        <>
          <section className="home-section">
            <h2 className="home-section-title">Lanzamientos recientes</h2>
            <div className="home-grid">
              {recentSongs.map((song) => (
                <SongCard
                  key={song.trackId}
                  song={song}
                  onPlay={(selectedSong) => onPlay?.(selectedSong, songs)}
                />
              ))}
            </div>
          </section>

          <section className="home-section">
            <h2 className="home-section-title">Pistas en tendencia</h2>
            <div className="home-list">
              {trendingSongs.map((song, index) => (
                <SongRow
                  key={song.trackId}
                  song={song}
                  index={index}
                  onPlay={(selectedSong) => onPlay?.(selectedSong, songs)}
                  isFavorite={favorites.some((item) => item.trackId === song.trackId)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default Home
