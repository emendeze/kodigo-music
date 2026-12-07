import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './PlayerBar.css'

function formatTime(seconds) {
  if (!seconds || !Number.isFinite(seconds)) {
    return '00:00'
  }

  const totalSeconds = Math.floor(seconds)
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const secs = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${secs}`
}

function PlayerBar({
  currentSong = null,
  isPlaying = false,
  favorites = [],
  onTogglePlay,
  onToggleFavorite,
  onNext,
  onPrev,
}) {
  const audioRef = useRef(null)
  const [progress, setProgress] = useState({
    src: '',
    currentTime: 0,
    duration: 0,
  })

  const previewUrl = currentSong?.previewUrl ?? ''
  const hasPreview = Boolean(previewUrl)
  const isFavorite = currentSong
    ? favorites.some((item) => item.trackId === currentSong.trackId)
    : false
  const currentTime = progress.src === previewUrl ? progress.currentTime : 0
  const duration = progress.src === previewUrl ? progress.duration : 0
  const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying && previewUrl) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [previewUrl, isPlaying])

  const handleTimeUpdate = (event) => {
    const audio = event.currentTarget
    setProgress({
      src: previewUrl,
      currentTime: audio.currentTime || 0,
      duration: Number.isFinite(audio.duration) ? audio.duration : 0,
    })
  }

  const handleEnded = () => {
    onNext?.()
  }

  const handleSeek = (event) => {
    const audio = audioRef.current
    if (!audio || !hasPreview || !duration) return

    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    audio.currentTime = ratio * duration
  }

  return (
    <footer className="player-bar" aria-label="Barra de reproducción">
      <audio
        ref={audioRef}
        src={previewUrl || undefined}
        onLoadedMetadata={handleTimeUpdate}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="player-bar-track">
        <div className="player-bar-cover" aria-hidden="true">
          {currentSong?.artworkUrl100 ? (
            <img
              src={currentSong.artworkUrl100}
              alt={`Portada de ${currentSong.trackName || 'canción'}`}
              className="player-bar-cover-img"
            />
          ) : (
            <span className="icon">album</span>
          )}
        </div>
        <div className="player-bar-meta">
          <p className="player-bar-title">
            {currentSong?.trackName || 'Sin canción seleccionada'}
          </p>
          <p className="player-bar-artist">
            {currentSong?.artistName || 'Elige una pista para escuchar'}
          </p>
        </div>
        <button
          type="button"
          className={isFavorite ? 'player-bar-fav active' : 'player-bar-fav'}
          onClick={() => onToggleFavorite?.(currentSong)}
          disabled={!currentSong}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          aria-pressed={isFavorite}
          title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          <span className="icon" aria-hidden="true">
            favorite
          </span>
        </button>
      </div>

      <div className="player-bar-center">
        <div className="player-bar-controls">
          <button
            type="button"
            className="player-bar-btn"
            onClick={() => onPrev?.()}
            disabled={!currentSong}
            aria-label="Canción anterior"
          >
            <span className="icon" aria-hidden="true">
              skip_previous
            </span>
          </button>
          <button
            type="button"
            className="player-bar-btn player-bar-play"
            onClick={() => onTogglePlay?.()}
            disabled={!hasPreview}
            aria-label={isPlaying && hasPreview ? 'Pausar' : 'Reproducir'}
            title={hasPreview ? 'Reproducir o pausar' : 'Sin muestra disponible'}
          >
            <span className="icon" aria-hidden="true">
              {isPlaying && hasPreview ? 'pause' : 'play_arrow'}
            </span>
          </button>
          <button
            type="button"
            className="player-bar-btn"
            onClick={() => onNext?.()}
            disabled={!currentSong}
            aria-label="Siguiente canción"
          >
            <span className="icon" aria-hidden="true">
              skip_next
            </span>
          </button>
        </div>

        <div className="player-bar-progress">
          <span className="player-bar-time">{formatTime(currentTime)}</span>
          <div
            className="player-bar-rail"
            onClick={handleSeek}
            aria-hidden="true"
          >
            <div
              className="player-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="player-bar-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-bar-actions">
        <Link to="/reproductor" className="player-bar-link">
          <span className="icon" aria-hidden="true">
            open_in_full
          </span>
          <span className="player-bar-link-text">Reproductor</span>
        </Link>
      </div>
    </footer>
  )
}

export default PlayerBar
