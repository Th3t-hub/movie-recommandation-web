import { useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, X } from 'lucide-react'
import { buildImageUrl, fetchActorDetailsAndCredits } from '../services/tmdb'
import MovieCard from './MovieCard'

const AVATAR_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
      <rect fill="#1a1612" width="300" height="450"/>
      <circle cx="150" cy="160" r="60" fill="#c9b8a0" opacity="0.3"/>
      <ellipse cx="150" cy="320" rx="100" ry="80" fill="#c9b8a0" opacity="0.3"/>
    </svg>`,
  )

/**
 * @param {{
 *   actorId: number
 *   canGoBack: boolean
 *   onBack: () => void
 *   onClose: () => void
 *   onSelectMovie: (movie: object) => void
 * }} props
 */
export default function ActorModal({
  actorId,
  canGoBack,
  onBack,
  onClose,
  onSelectMovie,
}) {
  const [actor, setActor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setActor(null)

    fetchActorDetailsAndCredits(actorId)
      .then((data) => {
        if (!cancelled) setActor(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load actor')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [actorId])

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

  const profile =
    buildImageUrl(actor?.profile_path, 'w500') || AVATAR_PLACEHOLDER

  const filmography = (actor?.movie_credits?.cast || [])
    .filter((m) => m.poster_path || m.title)
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    .slice(0, 12)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="actor-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-paper/10 bg-ink-soft shadow-2xl sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-paper/10 px-4 py-3 sm:px-6">
          {canGoBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-paper transition hover:bg-ink-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <span className="text-sm text-paper-muted">Actor</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-paper transition hover:bg-ink-muted"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="scrollbar-thin overflow-y-auto px-4 py-6 sm:px-6">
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
              <p className="font-medium text-paper">Could not load actor</p>
              <p className="mt-1 text-sm text-paper-muted">{error}</p>
            </div>
          )}

          {!loading && !error && actor && (
            <>
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
                <img
                  src={profile}
                  alt=""
                  className="mx-auto h-48 w-36 shrink-0 rounded-lg object-cover ring-1 ring-paper/10 sm:mx-0 sm:h-56 sm:w-40"
                />
                <div className="min-w-0 flex-1">
                  <h2
                    id="actor-modal-title"
                    className="font-display text-2xl text-paper sm:text-3xl"
                  >
                    {actor.name}
                  </h2>
                  <p className="mt-1 text-sm text-paper-muted">
                    {[actor.known_for_department, actor.birthday, actor.place_of_birth]
                      .filter(Boolean)
                      .join(' · ') || 'Actor'}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-paper/90 sm:text-base">
                    {actor.biography?.trim() ||
                      'No biography available for this person.'}
                  </p>
                </div>
              </div>

              <section className="mt-8">
                <h3 className="text-sm font-semibold tracking-wide text-paper-muted uppercase">
                  Known for
                </h3>
                {filmography.length === 0 ? (
                  <p className="mt-3 text-sm text-paper-muted">
                    No film credits found.
                  </p>
                ) : (
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {filmography.map((movie) => (
                      <li key={`${movie.id}-${movie.credit_id || movie.character || ''}`}>
                        <MovieCard movie={movie} onSelect={onSelectMovie} />
                      </li>
                    ))}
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
