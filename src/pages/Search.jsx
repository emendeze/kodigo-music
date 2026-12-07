import { useSearchParams } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce.js'
import { useSongs } from '../hooks/useSongs.js'
import SongRow from '../components/SongRow.jsx'
import './Search.css'

const GENRE_CARDS = [
  {
    id: 'indie-folk',
    label: 'Indie Folk',
    description: 'Guitarras cálidas y acústicas',
    icon: 'music_note',
    term: 'indie folk',
  },
  {
    id: 'electronica',
    label: 'Electrónica',
    description: 'Sintetizadores y ritmos orgánicos',
    icon: 'graphic_eq',
    term: 'electronic',
  },
  {
    id: 'jazz-bossa',
    label: 'Jazz & Bossa Nova',
    description: 'Sesiones de estudio y clásicos',
    icon: 'album',
    term: 'jazz bossa nova',
  },
]

function Search({ onPlay, favorites = [], onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const debouncedQuery = useDebounce(query, 500)
  const { songs, isLoading, error } = useSongs(debouncedQuery)

  const trimmedQuery = query.trim()
  const trimmedDebounced = debouncedQuery.trim()
  const isWaiting = Boolean(trimmedQuery) && trimmedQuery !== trimmedDebounced
  const showLoading = isLoading || isWaiting

  const handleInputChange = (event) => {
    const nextValue = event.target.value
    setSearchParams(nextValue ? { q: nextValue } : {}, { replace: true })
  }

  const handleGenreClick = (term) => {
    setSearchParams({ q: term })
  }

  return (
    <div className="search-page">
      <section className="search-header">
        <h1 className="search-title">Buscador y géneros</h1>
        <p className="search-subtitle">
          Explora por estilo musical o filtra el catálogo en tiempo real.
        </p>

        <div className="search-field">
          <span className="icon search-field-icon" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            className="search-input"
            placeholder="Filtrar por artista, canción o género..."
            aria-label="Filtrar por artista, canción o género"
            value={query}
            onChange={handleInputChange}
          />
        </div>
      </section>

      <section className="search-section">
        <h2 className="search-section-title">Explorar por género</h2>
        <div className="search-genres">
          {GENRE_CARDS.map((genre) => {
            const isActive =
              trimmedQuery.toLowerCase() === genre.term.toLowerCase()
            return (
              <button
                key={genre.id}
                type="button"
                className={
                  isActive ? 'search-genre-card active' : 'search-genre-card'
                }
                onClick={() => handleGenreClick(genre.term)}
              >
                <div className="search-genre-top">
                  <span className="search-genre-name">{genre.label}</span>
                  <span className="icon search-genre-icon" aria-hidden="true">
                    {genre.icon}
                  </span>
                </div>
                <span className="search-genre-desc">{genre.description}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="search-section">
        <h2 className="search-section-title">Resultados</h2>

        {!trimmedQuery && (
          <div className="search-status" role="status">
            <span className="icon" aria-hidden="true">
              search
            </span>
            <p>Escribe un término o selecciona un género para ver canciones.</p>
          </div>
        )}

        {trimmedQuery && showLoading && (
          <div className="search-status" role="status">
            <span className="icon" aria-hidden="true">
              hourglass_top
            </span>
            <p>Cargando resultados...</p>
          </div>
        )}

        {trimmedQuery && !showLoading && error && (
          <div className="search-status search-status-error" role="alert">
            <span className="icon" aria-hidden="true">
              error
            </span>
            <p>{error}</p>
          </div>
        )}

        {trimmedQuery && !showLoading && !error && songs.length === 0 && (
          <div className="search-status" role="status">
            <span className="icon" aria-hidden="true">
              music_off
            </span>
            <p>No se encontraron resultados para &ldquo;{trimmedDebounced}&rdquo;.</p>
          </div>
        )}

        {trimmedQuery && !showLoading && !error && songs.length > 0 && (
          <div className="search-results">
            {songs.map((song) => (
              <SongRow
                key={song.trackId}
                song={song}
                onPlay={(selectedSong) => onPlay?.(selectedSong, songs)}
                isFavorite={favorites.some((item) => item.trackId === song.trackId)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Search
