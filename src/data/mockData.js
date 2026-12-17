/** Fallback catalog used when VITE_TMDB_API_KEY is missing. */

export const MOCK_GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Science Fiction' },
  { id: 53, name: 'Thriller' },
]

export const MOCK_MOVIES = [
  {
    id: 101,
    title: 'Neon Harbor',
    overview:
      'A rogue detective races through a rain-soaked megacity to stop a corporate conspiracy before dawn.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.2,
    release_date: '2024-03-15',
    genre_ids: [28, 80, 53],
    runtime: 128,
  },
  {
    id: 102,
    title: 'The Last Orchard',
    overview:
      'Two estranged siblings inherit a failing orchard and rediscover the summers that shaped them.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 7.6,
    release_date: '2023-09-08',
    genre_ids: [18],
    runtime: 112,
  },
  {
    id: 103,
    title: 'Orbit Zero',
    overview:
      'A stranded crew must reboot a dying space station while something else wakes in the dark.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 7.9,
    release_date: '2025-01-22',
    genre_ids: [878, 53, 12],
    runtime: 141,
  },
  {
    id: 104,
    title: 'Laugh Track',
    overview:
      'A washed-up sitcom writer invents a viral persona and loses track of who is performing for whom.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 6.8,
    release_date: '2022-11-04',
    genre_ids: [35, 18],
    runtime: 98,
  },
  {
    id: 105,
    title: 'Glass Kingdom',
    overview:
      'An apprentice glassblower discovers her village is built over an ancient sleeping dragon.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.5,
    release_date: '2024-07-19',
    genre_ids: [14, 12, 16],
    runtime: 105,
  },
  {
    id: 106,
    title: 'Midnight Relay',
    overview:
      'Amateur radio operators intercept a distress call that should not exist — and answer it.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 7.1,
    release_date: '2021-05-30',
    genre_ids: [27, 53],
    runtime: 94,
  },
  {
    id: 107,
    title: 'Paper Crowns',
    overview:
      'A documentarian embeds with a traveling theater troupe rewriting forgotten folk myths.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 7.4,
    release_date: '2020-02-14',
    genre_ids: [99, 18],
    runtime: 119,
  },
  {
    id: 108,
    title: 'Static Bloom',
    overview:
      'In a city where memories are traded as currency, a florist sells the only unaltered past.',
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.0,
    release_date: '2025-06-01',
    genre_ids: [878, 18, 14],
    runtime: 134,
  },
]

export const MOCK_CAST = [
  {
    id: 201,
    name: 'Maya Chen',
    character: 'Lead',
    profile_path: null,
    known_for_department: 'Acting',
  },
  {
    id: 202,
    name: 'Jonah Reed',
    character: 'Rival',
    profile_path: null,
    known_for_department: 'Acting',
  },
  {
    id: 203,
    name: 'Sofia Alvarez',
    character: 'Mentor',
    profile_path: null,
    known_for_department: 'Acting',
  },
  {
    id: 204,
    name: 'Eli Park',
    character: 'Comic Relief',
    profile_path: null,
    known_for_department: 'Acting',
  },
  {
    id: 205,
    name: 'Nora Blake',
    character: 'Antagonist',
    profile_path: null,
    known_for_department: 'Acting',
  },
]

export const MOCK_ACTORS = {
  201: {
    id: 201,
    name: 'Maya Chen',
    biography:
      'Maya Chen is known for grounded performances in genre and drama, often playing characters who carry quiet resolve under pressure.',
    birthday: '1990-04-12',
    place_of_birth: 'Vancouver, Canada',
    profile_path: null,
    known_for_department: 'Acting',
  },
  202: {
    id: 202,
    name: 'Jonah Reed',
    biography:
      'Jonah Reed brings restless energy to rivals and antiheroes, with a background in indie thrillers and stage work.',
    birthday: '1987-11-03',
    place_of_birth: 'Chicago, USA',
    profile_path: null,
    known_for_department: 'Acting',
  },
  203: {
    id: 203,
    name: 'Sofia Alvarez',
    biography:
      'Sofia Alvarez is celebrated for mentor roles that balance warmth with steel, spanning animation voice work and live-action drama.',
    birthday: '1978-08-21',
    place_of_birth: 'Madrid, Spain',
    profile_path: null,
    known_for_department: 'Acting',
  },
  204: {
    id: 204,
    name: 'Eli Park',
    biography:
      'Eli Park specializes in sharp comic timing and heartfelt supporting turns across comedy and adventure films.',
    birthday: '1994-01-30',
    place_of_birth: 'Seoul, South Korea',
    profile_path: null,
    known_for_department: 'Acting',
  },
  205: {
    id: 205,
    name: 'Nora Blake',
    biography:
      'Nora Blake is a chameleon performer known for coldly charismatic antagonists and morally gray power players.',
    birthday: '1985-06-17',
    place_of_birth: 'London, UK',
    profile_path: null,
    known_for_department: 'Acting',
  },
}

export function getMockMovieDetails(id) {
  const movie = MOCK_MOVIES.find((m) => m.id === Number(id))
  if (!movie) return null
  return {
    ...movie,
    genres: MOCK_GENRES.filter((g) => movie.genre_ids.includes(g.id)),
    credits: {
      cast: MOCK_CAST.map((c, i) => ({
        ...c,
        character: c.character + (i === 0 ? ` (${movie.title})` : ''),
        order: i,
      })),
    },
  }
}

export function getMockActorDetails(id) {
  const actor = MOCK_ACTORS[Number(id)]
  if (!actor) {
    return {
      id: Number(id),
      name: 'Unknown Actor',
      biography: 'No biography available in mock data.',
      birthday: null,
      place_of_birth: null,
      profile_path: null,
      known_for_department: 'Acting',
      movie_credits: { cast: MOCK_MOVIES.slice(0, 4) },
    }
  }
  // Rotate movies per actor so exploration feels connected
  const offset = Number(id) % MOCK_MOVIES.length
  const credits = [
    ...MOCK_MOVIES.slice(offset),
    ...MOCK_MOVIES.slice(0, offset),
  ].slice(0, 5)
  return {
    ...actor,
    movie_credits: { cast: credits },
  }
}
