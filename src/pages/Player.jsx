import { useState } from 'react'
import './Player.css'

function formatDuration(trackTimeMillis) {
  if (!trackTimeMillis || Number.isNaN(trackTimeMillis)) {
    return '--:--'
  }

  const totalSeconds = Math.floor(trackTimeMillis / 1000)
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

function Player({
  currentSong = null,
  isPlaying = false,
  queue = [],
  history,
  onTogglePlay,
  onPlay,
}) {
  const [activeTab, setActiveTab] = useState('queue')

  const hasPreview = Boolean(currentSong?.previewUrl)
  const coverUrl = currentSong?.artworkUrl100
    ? currentSong.artworkUrl100.replace('100x100bb', '600x600bb')
    : ''
  const subtitle = [currentSong?.artistName, currentSong?.collectionName]
    .filter(Boolean)
    .join(' · ')

  const currentIndex = currentSong
    ? queue.findIndex((song) => song.trackId === currentSong.trackId)
    : -1

  const upcomingSongs = currentIndex >= 0 ? queue.slice(currentIndex) : queue
  const playedSongs = Array.isArray(history)
    ? history
    : currentIndex > 0
      ? queue.slice(0, currentIndex)
      : []

  const activeList = activeTab === 'queue' ? upcomingSongs : playedSongs
  const countLabel = `${activeList.length} ${activeList.length === 1 ? 'pista' : 'pistas'}`

  return (
    <div className="player-page">
      <section className="player-hero" aria-label="Pista actual">
        <div className="player-cover">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`Portada de ${currentSong?.trackName || 'canción'}`}
              className="player-cover-img"
            />
          ) : (
            <div className="player-cover-placeholder" aria-hidden="true">
              <span className="icon">album</span>
            </div>
          )}
        </div>

        <div className="player-details">
          <h1 className="player-title">
            {currentSong?.trackName || 'Sin canción seleccionada'}
          </h1>
          <p className="player-artist">
            {subtitle || 'Selecciona una canción desde Inicio o Buscador.'}
          </p>

          <div className="player-actions">
            <button
              type="button"
              className="player-btn-primary"
              onClick={() => onTogglePlay?.()}
              disabled={!hasPreview}
              title={
                hasPreview ? 'Reproducir o pausar pista' : 'Sin muestra disponible'
              }
            >
              {isPlaying && hasPreview ? 'Pausar pista' : 'Reproducir pista'}
            </button>

            <button type="button" className="player-btn-secondary">
              Añadir a playlist
            </button>
          </div>
        </div>
      </section>

      <aside className="player-queue" aria-label="Cola activa">
        <div className="player-queue-header">
          <h2 className="player-queue-title">Cola activa</h2>
          <span className="player-queue-count">{countLabel}</span>
        </div>

        <div className="player-tabs" role="tablist" aria-label="Lista de reproducción">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'queue'}
            className={activeTab === 'queue' ? 'player-tab active' : 'player-tab'}
            onClick={() => setActiveTab('queue')}
          >
            En cola
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            className={
              activeTab === 'history' ? 'player-tab active' : 'player-tab'
            }
            onClick={() => setActiveTab('history')}
          >
            Historial
          </button>
        </div>

        {activeList.length === 0 ? (
          <p className="player-queue-empty">
            {activeTab === 'queue'
              ? 'No hay canciones en la cola.'
              : 'Aún no hay canciones reproducidas.'}
          </p>
        ) : (
          <ul className="player-queue-list">
            {activeList.map((song, index) => {
              const isCurrent = song.trackId === currentSong?.trackId
              const canPlay = Boolean(song.previewUrl)

              return (
                <li key={`${activeTab}-${song.trackId}-${index}`}>
                  <button
                    type="button"
                    className={
                      isCurrent
                        ? 'player-queue-item active'
                        : 'player-queue-item'
                    }
                    disabled={!canPlay}
                    onClick={() => onPlay?.(song, queue)}
                  >
                    <span className="player-queue-index" aria-hidden="true">
                      {isCurrent ? (
                        <span className="icon">graphic_eq</span>
                      ) : (
                        String(index + 1).padStart(2, '0')
                      )}
                    </span>

                    <span className="player-queue-cover" aria-hidden="true">
                      {song.artworkUrl100 ? (
                        <img
                          src={song.artworkUrl100}
                          alt=""
                          className="player-queue-cover-img"
                          loading="lazy"
                        />
                      ) : (
                        <span className="icon">music_note</span>
                      )}
                    </span>

                    <span className="player-queue-meta">
                      <span className="player-queue-song">
                        {song.trackName || 'Sin título'}
                      </span>
                      <span className="player-queue-artist">
                        {song.artistName || 'Artista desconocido'}
                      </span>
                    </span>

                    <span className="player-queue-duration">
                      {formatDuration(song.trackTimeMillis)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </aside>
    </div>
  )
}

export default Player
