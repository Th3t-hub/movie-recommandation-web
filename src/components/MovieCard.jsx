import { useState } from 'react'
import { Info, Star } from 'lucide-react'
import { buildImageUrl } from '../services/tmdb'

const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="513" viewBox="0 0 342 513">
      <rect fill="#1a1612" width="342" height="513"/>
      <text x="50%" y="48%" fill="#c9b8a0" font-family="sans-serif" font-size="18" text-anchor="middle">No Poster</text>
    </svg>`,
  )

/**
 * @param {{
 *   movie: {
 *     id: number
 *     title: string
 *     overview?: string
 *     poster_path?: string | null
 *     vote_average?: number
 *     release_date?: string
 *   }
 *   onSelect: (movie: object) => void
 * }} props
 */
export default function MovieCard({ movie, onSelect }) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const poster = buildImageUrl(movie.poster_path, 'w342') || PLACEHOLDER
  const year = movie.release_date?.slice(0, 4) || '—'
  const rating =
    typeof movie.vote_average === 'number'
      ? movie.vote_average.toFixed(1)
      : '—'

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg bg-ink-soft outline-none ring-accent/0 transition duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-accent/40 focus-within:ring-2 focus-within:ring-accent/40">
      <button
        type="button"
        onClick={() => onSelect(movie)}
        className="relative aspect-[2/3] w-full overflow-hidden text-left"
        aria-label={`Open details for ${movie.title}`}
      >
        <img
          src={poster}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/70 to-transparent p-3 transition duration-300 ${
            previewOpen
              ? 'opacity-100'
              : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
          }`}
        >
          <p className="line-clamp-4 text-xs leading-relaxed text-paper/90 sm:text-sm">
            {movie.overview?.trim() || 'No overview available.'}
          </p>
          <span className="mt-2 text-xs font-semibold text-accent-soft">
            View details →
          </span>
        </div>
      </button>

      <div className="flex items-start justify-between gap-2 p-3">
        <div className="min-w-0">
          <h3 className="truncate font-medium text-paper" title={movie.title}>
            {movie.title}
          </h3>
          <p className="mt-0.5 text-xs text-paper-muted">{year}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded bg-ink-muted px-1.5 py-0.5 text-xs font-medium text-accent-soft">
            <Star className="h-3 w-3 fill-accent text-accent" aria-hidden />
            {rating}
          </span>
          <button
            type="button"
            className="rounded p-1 text-paper-muted transition hover:bg-ink-muted hover:text-paper md:hidden"
            aria-label={previewOpen ? 'Hide preview' : 'Show preview'}
            aria-pressed={previewOpen}
            onClick={(e) => {
              e.stopPropagation()
              setPreviewOpen((open) => !open)
            }}
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
