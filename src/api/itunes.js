const BASE_URL = 'https://itunes.apple.com/search'

export async function searchSongs(term, { signal } = {}) {
  const cleanTerm = term?.trim()
  if (!cleanTerm) {
    return []
  }

  const url = `${BASE_URL}?term=${encodeURIComponent(cleanTerm)}&media=music&entity=song&limit=20&country=US`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error('No se pudieron obtener las canciones. Intenta de nuevo.')
  }

  const data = await response.json()
  return Array.isArray(data.results) ? data.results : []
}
