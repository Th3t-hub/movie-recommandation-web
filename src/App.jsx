import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import GenreBar from './components/GenreBar'
import MovieGrid from './components/MovieGrid'
import MovieModal from './components/MovieModal'
import ActorModal from './components/ActorModal'
import { useDebounce } from './hooks/useDebounce'
import {
  fetchGenres,
  fetchMoviesByGenre,
  fetchTrending,
  isUsingLiveApi,
  searchMovies,
} from './services/tmdb'

/**
 * @typedef {{ type: 'movie', id: number } | { type: 'actor', id: number }} ViewFrame
 */

export default function App() {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  /** @type {[ViewFrame[], Function]} */
  const [viewStack, setViewStack] = useState([])

  const debouncedQuery = useDebounce(searchQuery, 400)

  // Load genres once
  useEffect(() => {
    let cancelled = false
    fetchGenres()
      .then((list) => {
        if (!cancelled) setGenres(list)
      })
      .catch(() => {
        if (!cancelled) setGenres([])
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Discovery: trending / search / genre
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    const load = async () => {
      try {
        let data
        if (debouncedQuery.trim()) {
          data = await searchMovies(debouncedQuery, page)
        } else if (selectedGenre) {
          data = await fetchMoviesByGenre(selectedGenre, page)
        } else {
          data = await fetchTrending(page)
        }
        if (cancelled) return
        setMovies(data.results || [])
        setTotalPages(data.total_pages || 1)
      } catch (err) {
        if (!cancelled) {
          setMovies([])
          setError(err.message || 'Failed to load movies')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [debouncedQuery, selectedGenre, page])

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
    setPage(1)
    if (value.trim()) setSelectedGenre(null)
  }, [])

  const handleGenreSelect = useCallback((genreId) => {
    setSelectedGenre(genreId)
    setPage(1)
    if (genreId) setSearchQuery('')
  }, [])

  const pushView = useCallback((frame) => {
    setViewStack((stack) => [...stack, frame])
  }, [])

  const popView = useCallback(() => {
    setViewStack((stack) => stack.slice(0, -1))
  }, [])

  const clearViews = useCallback(() => {
    setViewStack([])
  }, [])

  const openMovie = useCallback(
    (movie) => {
      if (!movie?.id) return
      pushView({ type: 'movie', id: movie.id })
    },
    [pushView],
  )

  const openActor = useCallback(
    (personId) => {
      if (!personId) return
      pushView({ type: 'actor', id: personId })
    },
    [pushView],
  )

  const currentView = viewStack[viewStack.length - 1] || null
  const canGoBack = viewStack.length > 1

  return (
    <div className="film-grain min-h-screen">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        usingMock={!isUsingLiveApi}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-8 max-w-2xl">
          <h1 className="font-display text-3xl text-paper sm:text-4xl">
            Discover your next watch
          </h1>
          <p className="mt-2 text-sm text-paper-muted sm:text-base">
            Browse trending titles, filter by genre, or dig into cast and
            filmographies — then keep exploring.
          </p>
        </section>

        <section className="mb-6" aria-label="Genres">
          <GenreBar
            genres={genres}
            selectedGenre={selectedGenre}
            onSelect={handleGenreSelect}
            disabled={Boolean(debouncedQuery.trim())}
          />
          {debouncedQuery.trim() && (
            <p className="mt-2 text-xs text-paper-muted">
              Genre filters pause while searching. Clear the search to filter
              again.
            </p>
          )}
        </section>

        <MovieGrid
          movies={movies}
          loading={loading}
          error={error}
          onSelectMovie={openMovie}
        />

        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md bg-ink-muted px-4 py-2 text-sm font-medium text-paper transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-paper-muted">
              Page {page} of {Math.min(totalPages, 500)}
            </span>
            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-md bg-ink-muted px-4 py-2 text-sm font-medium text-paper transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-paper/10 py-6 text-center text-xs text-paper-muted">
        Movie data courtesy of{' '}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noreferrer"
          className="text-accent-soft underline-offset-2 hover:underline"
        >
          TMDB
        </a>
        . This product uses the TMDB API but is not endorsed or certified by
        TMDB.
      </footer>

      {currentView?.type === 'movie' && (
        <MovieModal
          key={`movie-${currentView.id}-${viewStack.length}`}
          movieId={currentView.id}
          canGoBack={canGoBack}
          onBack={popView}
          onClose={clearViews}
          onSelectActor={openActor}
        />
      )}

      {currentView?.type === 'actor' && (
        <ActorModal
          key={`actor-${currentView.id}-${viewStack.length}`}
          actorId={currentView.id}
          canGoBack={canGoBack}
          onBack={popView}
          onClose={clearViews}
          onSelectMovie={openMovie}
        />
      )}
    </div>
  )
}
