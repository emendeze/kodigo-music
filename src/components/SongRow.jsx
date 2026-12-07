import './SongRow.css'

function formatDuration(trackTimeMillis) {
  if (!trackTimeMillis || Number.isNaN(trackTimeMillis)) {
    return '--:--'
  }

  const totalSeconds = Math.floor(trackTimeMillis / 1000)
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

function SongRow({
  song,
  index,
  onPlay,
  isFavorite = false,
  onToggleFavorite,
}) {
  if (!song) return null

  const hasPreview = Boolean(song.previewUrl)

  return (
    <article className="song-row">
      {typeof index === 'number' && (
        <span className="song-row-index">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      <div className="song-row-media">
        {song.artworkUrl100 ? (
          <img
            src={song.artworkUrl100}
            alt={`Portada de ${song.trackName || 'canción'}`}
            className="song-row-cover"
            loading="lazy"
          />
        ) : (
          <div className="song-row-placeholder" aria-hidden="true">
            <span className="icon">music_note</span>
          </div>
        )}
      </div>

      <div className="song-row-info">
        <p className="song-row-title">{song.trackName || 'Sin título'}</p>
        <p className="song-row-artist">
          {song.artistName || 'Artista desconocido'}
        </p>
      </div>

      <span className="song-row-duration">
        {formatDuration(song.trackTimeMillis)}
      </span>

      <button
        type="button"
        className={isFavorite ? 'song-row-fav active' : 'song-row-fav'}
        onClick={() => onToggleFavorite?.(song)}
        aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        aria-pressed={isFavorite}
        title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
      >
        <span className="icon" aria-hidden="true">
          favorite
        </span>
      </button>

      <button
        type="button"
        className="song-row-play"
        disabled={!hasPreview}
        onClick={() => onPlay?.(song)}
        aria-label={
          hasPreview
            ? `Reproducir ${song.trackName || 'canción'}`
            : 'Vista previa no disponible'
        }
        title={hasPreview ? 'Reproducir muestra' : 'Sin muestra disponible'}
      >
        <span className="icon" aria-hidden="true">
          play_arrow
        </span>
      </button>
    </article>
  )
}

export default SongRow
