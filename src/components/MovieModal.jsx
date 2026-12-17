import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Clock, LoaderCircle, Star, X } from 'lucide-react'
import { buildImageUrl, fetchMovieDetailsWithCredits } from '../services/tmdb'

const POSTER_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
      <rect fill="#1a1612" width="500" height="750"/>
      <text x="50%" y="50%" fill="#c9b8a0" font-family="sans-serif" font-size="22" text-anchor="middle">No Poster</text>
    </svg>`,
  )

const AVATAR_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="185" height="185" viewBox="0 0 185 185">
      <rect fill="#2a241c" width="185" height="185"/>
      <circle cx="92.5" cy="70" r="32" fill="#c9b8a0" opacity="0.35"/>
      <ellipse cx="92.5" cy="150" rx="55" ry="40" fill="#c9b8a0" opacity="0.35"/>
    </svg>`,
  )

/**
 * @param {{
 *   movieId: number
 *   canGoBack: boolean
 *   onBack: () => void
 *   onClose: () => void
 *   onSelectActor: (personId: number) => void
 * }} props
 */
export default function MovieModal({
  movieId,
  canGoBack,
  onBack,
  onClose,
  onSelectActor,
}) {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const panelRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setMovie(null)

    fetchMovieDetailsWithCredits(movieId)
      .then((data) => {
        if (!cancelled) setMovie(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load movie')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [movieId])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const cast = movie?.credits?.cast?.slice(0, 16) || []
  const poster =
    buildImageUrl(movie?.poster_path, 'w500') || POSTER_PLACEHOLDER
  const backdrop = buildImageUrl(movie?.backdrop_path, 'w780')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-paper/10 bg-ink-soft shadow-2xl sm:rounded-2xl"
      >
        <div className="relative shrink-0">
          {backdrop && (
            <img
              src={backdrop}
              alt=""
              className="h-36 w-full object-cover sm:h-44"
            />
          )}
          {!backdrop && <div className="h-20 bg-ink-muted sm:h-24" />}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-soft to-transparent" />
          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            {canGoBack ? (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 rounded-md bg-ink/70 px-3 py-1.5 text-sm font-medium text-paper backdrop-blur transition hover:bg-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-ink/70 p-2 text-paper backdrop-blur transition hover:bg-ink"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="scrollbar-thin overflow-y-auto px-4 pb-8 sm:px-6">
          {loading && (
            <div
              className="flex min-h-[240px] items-center justify-center"
              role="status"
            >
              <LoaderCircle className="h-8 w-8 animate-spin text-accent" />
            </div>
          )}

          {error && (
            <div className="py-10 text-center" role="alert">
              <p className="font-medium text-paper">Could not load movie</p>
              <p className="mt-1 text-sm text-paper-muted">{error}</p>
            </div>
          )}

          {!loading && !error && movie && (
            <>
              <div className="-mt-12 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:gap-6">
                <img
                  src={poster}
                  alt=""
                  className="mx-auto h-48 w-32 shrink-0 rounded-lg object-cover shadow-lg ring-1 ring-paper/10 sm:mx-0 sm:h-56 sm:w-36"
                />
                <div className="min-w-0 flex-1 pt-2 sm:pt-10">
                  <h2
                    id="movie-modal-title"
                    className="font-display text-2xl text-paper sm:text-3xl"
                  >
                    {movie.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-paper-muted">
                    <span className="inline-flex items-center gap-1 text-accent-soft">
                      <Star
                        className="h-3.5 w-3.5 fill-accent text-accent"
                        aria-hidden
                      />
                      {typeof movie.vote_average === 'number'
                        ? movie.vote_average.toFixed(1)
                        : '—'}
                    </span>
                    <span>{movie.release_date || 'Unknown date'}</span>
                    {movie.runtime ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden />
                        {movie.runtime} min
                      </span>
                    ) : null}
                  </div>
                  {movie.genres?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {movie.genres.map((g) => (
                        <span
                          key={g.id}
                          className="rounded bg-ink-muted px-2 py-0.5 text-xs text-paper-muted"
                        >
                          {g.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <section className="mt-6">
                <h3 className="text-sm font-semibold tracking-wide text-paper-muted uppercase">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/90 sm:text-base">
                  {movie.overview?.trim() || 'No overview available.'}
                </p>
              </section>

              <section className="mt-8">
                <h3 className="text-sm font-semibold tracking-wide text-paper-muted uppercase">
                  Cast
                </h3>
                {cast.length === 0 ? (
                  <p className="mt-3 text-sm text-paper-muted">
                    No cast listed.
                  </p>
                ) : (
                  <ul className="scrollbar-thin mt-3 flex gap-3 overflow-x-auto pb-2">
                    {cast.map((person) => {
                      const photo =
                        buildImageUrl(person.profile_path, 'w185') ||
                        AVATAR_PLACEHOLDER
                      return (
                        <li key={`${person.id}-${person.cast_id || person.credit_id || person.character}`} className="w-24 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectActor(person.id)}
                            className="group w-full text-left"
                          >
                            <img
                              src={photo}
                              alt=""
                              className="aspect-square w-full rounded-lg object-cover ring-1 ring-paper/10 transition group-hover:ring-accent/50"
                            />
                            <p className="mt-1.5 truncate text-xs font-medium text-paper group-hover:text-accent-soft">
                              {person.name}
                            </p>
                            <p className="truncate text-[11px] text-paper-muted">
                              {person.character || '—'}
                            </p>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
