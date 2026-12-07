import { useEffect, useState } from 'react'
import { searchSongs } from '../api/itunes.js'

export function useSongs(term) {
  const cleanTerm = term?.trim() ?? ''
  const [state, setState] = useState({
    term: '',
    songs: [],
    error: null,
  })

  useEffect(() => {
    if (!cleanTerm) {
      return
    }

    const controller = new AbortController()

    searchSongs(cleanTerm, { signal: controller.signal })
      .then((results) => {
        if (!controller.signal.aborted) {
          setState({ term: cleanTerm, songs: results, error: null })
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted && err.name !== 'AbortError') {
          setState({
            term: cleanTerm,
            songs: [],
            error: err.message || 'Ocurrió un error al cargar las canciones.',
          })
        }
      })

    return () => controller.abort()
  }, [cleanTerm])

  if (!cleanTerm) {
    return { songs: [], isLoading: false, error: null }
  }

  const isLoading = state.term !== cleanTerm

  return {
    songs: isLoading ? [] : state.songs,
    isLoading,
    error: isLoading ? null : state.error,
  }
}
