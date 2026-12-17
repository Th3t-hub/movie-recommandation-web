# Reel — Movie Recommendation SPA

Responsive React + Tailwind CSS movie discovery app powered by the [TMDB](https://www.themoviedb.org/) API.

## Features

- Trending movies, search, and genre filters
- Movie details with cast (via `append_to_response=credits`)
- Actor profiles and filmography (via `append_to_response=movie_credits`)
- Navigation stack for seamless movie ↔ actor exploration with Back
- Hover / tap quick-previews on movie cards
- Loading, empty, and error states
- Mock catalog when `VITE_TMDB_API_KEY` is missing

## Setup

```bash
npm install
cp .env.example .env
```

Add your TMDB API key to `.env`:

```
VITE_TMDB_API_KEY=your_key_here
```

Get a key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).

```bash
npm run dev
```

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start Vite dev server    |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |

## Project structure

```
src/
  components/   Navbar, GenreBar, MovieGrid, MovieCard, MovieModal, ActorModal
  hooks/        useDebounce
  services/     tmdb.js (API + image helpers)
  data/         mockData.js (offline fallback)
  App.jsx       Discovery state + viewStack
```
