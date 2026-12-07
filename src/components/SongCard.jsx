import './SongCard.css'

function getReleaseYear(releaseDate) {
  if (!releaseDate) return ''
  const year = new Date(releaseDate).getFullYear()
  return Number.isNaN(year) ? '' : String(year)
}

function SongCard({ song, onPlay }) {
  if (!song) return null

  const coverUrl = song.artworkUrl100
    ? song.artworkUrl100.replace('100x100bb', '300x300bb')
    : ''
  const year = getReleaseYear(song.releaseDate)
  const metaText = [song.primaryGenreName, year].filter(Boolean).join(' · ')
  const hasPreview = Boolean(song.previewUrl)

  return (
    <article className="song-card">
      <div className="song-card-media">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Portada de ${song.trackName || 'canción'}`}
            className="song-card-cover"
            loading="lazy"
          />
        ) : (
          <div className="song-card-placeholder" aria-hidden="true">
            <span className="icon">music_note</span>
          </div>
        )}

        <button
          type="button"
          className="song-card-play"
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
      </div>

      <div className="song-card-body">
        <h3 className="song-card-title">{song.trackName || 'Sin título'}</h3>
        <p className="song-card-artist">
          {song.artistName || 'Artista desconocido'}
        </p>
        {metaText && <p className="song-card-meta">{metaText}</p>}
      </div>
    </article>
  )
}

export default SongCard
