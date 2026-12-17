import MovieCard from './MovieCard'
import { Film, LoaderCircle } from 'lucide-react'

/**
 * @param {{
 *   movies: Array<object>
 *   loading: boolean
 *   error: string | null
 *   onSelectMovie: (movie: object) => void
 *   emptyMessage?: string
 * }} props
 */
export default function MovieGrid({
  movies,
  loading,
  error,
  onSelectMovie,
  emptyMessage = 'No movies found. Try another search or genre.',
}) {
  if (loading && movies.length === 0) {
    return (
      <div
        className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-paper-muted"
        role="status"
        aria-live="polite"
      >
        <LoaderCircle className="h-8 w-8 animate-spin text-accent" />
        <p className="text-sm">Loading movies…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="flex min-h-[30vh] flex-col items-center justify-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-10 text-center"
        role="alert"
      >
        <p className="font-medium text-paper">Something went wrong</p>
        <p className="max-w-md text-sm text-paper-muted">{error}</p>
      </div>
    )
  }

  if (!loading && movies.length === 0) {
    return (
      <div className="flex min-h-[30vh] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-paper/15 px-4 py-12 text-center">
        <Film className="h-10 w-10 text-paper-muted" aria-hidden />
        <p className="max-w-sm text-sm text-paper-muted">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {loading && (
        <div
          className="absolute inset-0 z-10 flex items-start justify-center bg-ink/40 pt-16 backdrop-blur-[1px]"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="h-7 w-7 animate-spin text-accent" />
        </div>
      )}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {movies.map((movie) => (
          <li key={movie.id}>
            <MovieCard movie={movie} onSelect={onSelectMovie} />
          </li>
        ))}
      </ul>
    </div>
  )
}
