import { useState } from 'react'
import SongRow from '../components/SongRow.jsx'
import PlaylistForm from '../components/PlaylistForm.jsx'
import './Library.css'

function Library({
  playlists = [],
  favorites = [],
  onPlay,
  onCreatePlaylist,
  onToggleFavorite,
}) {
  const [activeSection, setActiveSection] = useState('playlists')
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId)
    document
      .getElementById(`library-${sectionId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleCreate = (playlistData) => {
    onCreatePlaylist?.(playlistData)
    setIsFormOpen(false)
  }

  return (
    <div className="library-page">
      <section className="library-header">
        <div className="library-header-top">
          <div className="library-header-copy">
            <h1 className="library-title">Tu biblioteca</h1>
            <p className="library-subtitle">
              Playlists personales y canciones favoritas.
            </p>
          </div>
          <button
            type="button"
            className="library-create-btn"
            onClick={() => setIsFormOpen(true)}
          >
            Crear playlist
          </button>
        </div>

        <div className="library-chips" role="group" aria-label="Secciones de biblioteca">
          <button
            type="button"
            className={
              activeSection === 'playlists'
                ? 'library-chip active'
                : 'library-chip'
            }
            aria-pressed={activeSection === 'playlists'}
            onClick={() => handleSelectSection('playlists')}
          >
            Playlists ({playlists.length})
          </button>
          <button
            type="button"
            className={
              activeSection === 'favorites'
                ? 'library-chip active'
                : 'library-chip'
            }
            aria-pressed={activeSection === 'favorites'}
            onClick={() => handleSelectSection('favorites')}
          >
            Canciones favoritas ({favorites.length})
          </button>
        </div>
      </section>

      <section id="library-playlists" className="library-section">
        <h2 className="library-section-title">Playlists curadas por ti</h2>

        {playlists.length === 0 ? (
          <div className="library-empty" role="status">
            <span className="icon" aria-hidden="true">
              queue_music
            </span>
            <p>Aún no tienes playlists creadas.</p>
          </div>
        ) : (
          <div className="library-playlists-grid">
            {playlists.map((playlist) => {
              const count = playlist.songs?.length ?? 0
              const meta = [
                `${count} ${count === 1 ? 'pista' : 'pistas'}`,
                playlist.genre,
              ]
                .filter(Boolean)
                .join(' · ')

              return (
                <article key={playlist.id} className="library-playlist-card">
                  <div className="library-playlist-info">
                    <h3 className="library-playlist-name">{playlist.name}</h3>
                    <p className="library-playlist-meta">{meta}</p>
                    <p className="library-playlist-desc">
                      {playlist.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      <section id="library-favorites" className="library-section">
        <h2 className="library-section-title">Canciones favoritas</h2>

        {favorites.length === 0 ? (
          <div className="library-empty" role="status">
            <span className="icon" aria-hidden="true">
              favorite_border
            </span>
            <p>
              Aún no tienes canciones favoritas. Toca el corazón en una canción
              para guardarla aquí.
            </p>
          </div>
        ) : (
          <div className="library-favorites-list">
            {favorites.map((song) => (
              <SongRow
                key={song.trackId}
                song={song}
                onPlay={(selectedSong) => onPlay?.(selectedSong, favorites)}
                isFavorite
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

      {isFormOpen && (
        <PlaylistForm
          onCreate={handleCreate}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  )
}

export default Library
