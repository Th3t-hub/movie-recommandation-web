import { Clapperboard, Search, X } from 'lucide-react'

/**
 * @param {{
 *   searchQuery: string
 *   onSearchChange: (value: string) => void
 *   usingMock: boolean
 * }} props
 */
export default function Navbar({ searchQuery, onSearchChange, usingMock }) {
  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="group flex items-center gap-2.5 no-underline">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-ink transition-transform duration-300 group-hover:scale-105">
              <Clapperboard className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <span className="font-display text-2xl tracking-tight text-paper sm:text-3xl">
              Reel
            </span>
          </a>
          {usingMock && (
            <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent-soft sm:hidden">
              Demo data
            </span>
          )}
        </div>

        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-paper-muted"
            aria-hidden
          />
          <label htmlFor="movie-search" className="sr-only">
            Search movies
          </label>
          <input
            id="movie-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search titles, moods, keywords…"
            className="w-full rounded-lg border border-paper/15 bg-ink-soft py-2.5 pr-10 pl-10 text-sm text-paper outline-none transition placeholder:text-paper-muted/70 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-paper-muted transition hover:bg-ink-muted hover:text-paper"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {usingMock && (
          <span className="hidden shrink-0 rounded border border-accent/40 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-soft sm:inline-flex">
            Demo data · add VITE_TMDB_API_KEY
          </span>
        )}
      </div>
    </header>
  )
}
