/**
 * @param {{
 *   genres: Array<{ id: number, name: string }>
 *   selectedGenre: number | null
 *   onSelect: (genreId: number | null) => void
 *   disabled?: boolean
 * }} props
 */
export default function GenreBar({
  genres,
  selectedGenre,
  onSelect,
  disabled = false,
}) {
  return (
    <div className="scrollbar-thin -mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div
        className="flex w-max gap-2 pb-1"
        role="listbox"
        aria-label="Filter by genre"
      >
        <button
          type="button"
          role="option"
          aria-selected={selectedGenre === null}
          disabled={disabled}
          onClick={() => onSelect(null)}
          className={`shrink-0 rounded-md px-3.5 py-1.5 text-sm font-medium transition disabled:opacity-50 ${
            selectedGenre === null
              ? 'bg-accent text-ink'
              : 'bg-ink-muted text-paper-muted hover:bg-ink-soft hover:text-paper'
          }`}
        >
          All
        </button>
        {genres.map((genre) => {
          const active = selectedGenre === genre.id
          return (
            <button
              key={genre.id}
              type="button"
              role="option"
              aria-selected={active}
              disabled={disabled}
              onClick={() => onSelect(active ? null : genre.id)}
              className={`shrink-0 rounded-md px-3.5 py-1.5 text-sm font-medium transition disabled:opacity-50 ${
                active
                  ? 'bg-accent text-ink'
                  : 'bg-ink-muted text-paper-muted hover:bg-ink-soft hover:text-paper'
              }`}
            >
              {genre.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
