import {
  MOCK_GENRES,
  MOCK_MOVIES,
  getMockMovieDetails,
  getMockActorDetails,
} from '../data/mockData'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

/** True when requests hit the live TMDB API. */
export const isUsingLiveApi = Boolean(API_KEY)

/**
 * Build a TMDB image URL with null-safe fallbacks.
 * @param {string | null | undefined} path
 * @param {'w185' | 'w342' | 'w500' | 'w780' | 'original'} [size='w500']
 * @returns {string | null}
 */
export function buildImageUrl(path, size = 'w500') {
  if (!path || typeof path !== 'string') return null
  return `${IMAGE_BASE}/${size}${path}`
}

async function tmdbFetch(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY')
  }

  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value))
    }
  })

  const res = await fetch(url.toString())
  if (!res.ok) {
    throw new Error(`TMDB error ${res.status}: ${res.statusText}`)
  }
  return res.json()
}

function paginateMock(list, page = 1, pageSize = 20) {
  const start = (page - 1) * pageSize
  const results = list.slice(start, start + pageSize)
  return {
    page,
    results,
    total_pages: Math.max(1, Math.ceil(list.length / pageSize)),
    total_results: list.length,
  }
}

/**
 * @param {number} [page=1]
 */
export async function fetchTrending(page = 1) {
  try {
    return await tmdbFetch('/trending/movie/week', { page })
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return paginateMock(MOCK_MOVIES, page)
    }
    throw err
  }
}

/**
 * @param {string} query
 * @param {number} [page=1]
 */
export async function searchMovies(query, page = 1) {
  const trimmed = (query || '').trim()
  if (!trimmed) {
    return fetchTrending(page)
  }

  try {
    return await tmdbFetch('/search/movie', {
      query: trimmed,
      page,
      include_adult: false,
    })
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      const q = trimmed.toLowerCase()
      const filtered = MOCK_MOVIES.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.overview.toLowerCase().includes(q),
      )
      return paginateMock(filtered, page)
    }
    throw err
  }
}

/**
 * Discover movies by genre (used when a genre chip is selected).
 * @param {number} genreId
 * @param {number} [page=1]
 */
export async function fetchMoviesByGenre(genreId, page = 1) {
  try {
    return await tmdbFetch('/discover/movie', {
      with_genres: genreId,
      page,
      sort_by: 'popularity.desc',
    })
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      const filtered = MOCK_MOVIES.filter((m) =>
        m.genre_ids.includes(Number(genreId)),
      )
      return paginateMock(filtered, page)
    }
    throw err
  }
}

export async function fetchGenres() {
  try {
    const data = await tmdbFetch('/genre/movie/list')
    return data.genres || []
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return MOCK_GENRES
    }
    throw err
  }
}

/**
 * Movie details with cast via append_to_response=credits
 * @param {number|string} movieId
 */
export async function fetchMovieDetailsWithCredits(movieId) {
  try {
    return await tmdbFetch(`/movie/${movieId}`, {
      append_to_response: 'credits',
    })
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      const details = getMockMovieDetails(movieId)
      if (!details) throw new Error('Movie not found')
      return details
    }
    throw err
  }
}

/**
 * Actor profile + filmography via append_to_response=movie_credits
 * @param {number|string} personId
 */
export async function fetchActorDetailsAndCredits(personId) {
  try {
    return await tmdbFetch(`/person/${personId}`, {
      append_to_response: 'movie_credits',
    })
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return getMockActorDetails(personId)
    }
    throw err
  }
}
