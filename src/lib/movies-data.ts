export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  image_url: string
  summary: string
  genre: string
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
    summary: "A thief steals secrets through dreams.",
    genre: "Sci-Fi",
  },
  {
    id: 2,
    title: "Matrix",
    year: 1999,
    rating: 8.7,
    image_url: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    summary: "A hacker discovers reality is a simulation.",
    genre: "Action",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    image_url: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
    summary: "Explorers travel through space and time.",
    genre: "Sci-Fi",
  },
  {
    id: 4,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    summary: "Batman fights the Joker in Gotham.",
    genre: "Action",
  },
  {
    id: 5,
    title: "Parasite",
    year: 2019,
    rating: 8.6,
    image_url: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg",
    summary: "A poor family infiltrates a rich household.",
    genre: "Thriller",
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    image_url: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
    summary: "Heroes assemble to undo destruction.",
    genre: "Action",
  },
  {
    id: 7,
    title: "Gladiator",
    year: 2000,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    summary: "A general seeks revenge as a gladiator.",
    genre: "Drama",
  },
  {
    id: 8,
    title: "The Lion King",
    year: 1994,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_FMjpg_UX1000_.jpg",
    summary: "A lion cub's journey to become king.",
    genre: "Animation",
  },
  {
    id: 9,
    title: "Titanic",
    year: 1997,
    rating: 7.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    summary: "A tragic romance on the Titanic.",
    genre: "Romance",
  },
  {
    id: 10,
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_FMjpg_UX1000_.jpg",
    summary: "Life story of a simple man.",
    genre: "Drama",
  },
  {
    id: 11,
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    image_url: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    summary: "Crime family saga.",
    genre: "Crime",
  },
  {
    id: 12,
    title: "Star Wars: A New Hope",
    year: 1977,
    rating: 8.6,
    image_url: "https://m.media-amazon.com/images/M/MV5BOTA5NjhiOTAtZWM0ZC00MWNhLThiMzEtZDFkOTk2OTU1ZDJkXkEyXkFqcGdeQXVyMTA4NDI1NTQx._V1_FMjpg_UX1000_.jpg",
    summary: "The original Star Wars adventure.",
    genre: "Sci-Fi",
  },
  {
    id: 13,
    title: "Jurassic Park",
    year: 1993,
    rating: 8.1,
    image_url: "https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_FMjpg_UX1000_.jpg",
    summary: "Dinosaurs brought back to life.",
    genre: "Adventure",
  },
  {
    id: 14,
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTg0NjUwMzg5NF5BMl5BanBnXkFtZTcwNDQ5MzI0MQ@@._V1_FMjpg_UX1000_.jpg",
    summary: "Hope and friendship in prison.",
    genre: "Drama",
  },
  {
    id: 15,
    title: "The Avengers",
    year: 2012,
    rating: 8.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
    summary: "Superheroes team up to save the world.",
    genre: "Action",
  },
  {
    id: 16,
    title: "Finding Nemo",
    year: 2003,
    rating: 8.1,
    image_url: "http://img2.wikia.nocookie.net/__cb20130420022756/disney/images/b/ba/Finding_Nemo-_2003.jpg",
    summary: "A clownfish searches for his son.",
    genre: "Animation",
  },
  {
    id: 17,
    title: "The Prestige",
    year: 2006,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_FMjpg_UX1000_.jpg",
    summary: "Rival magicians compete fiercely.",
    genre: "Mystery",
  },
  {
    id: 18,
    title: "The Silence of the Lambs",
    year: 1991,
    rating: 8.6,
    image_url: "https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    summary: "An FBI agent hunts a serial killer.",
    genre: "Thriller",
  },
  {
    id: 19,
    title: "Back to the Future",
    year: 1985,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BZTMxMGM5MjItNDJhNy00MWI2LWJlZWMtOWFhMjI5ZTQwMWM3XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg",
    summary: "Time travel adventure.",
    genre: "Sci-Fi",
  },
  {
    id: 20,
    title: "The Departed",
    year: 2006,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTI1MTY2OTIxNV5BMl5BanBnXkFtZTYwNjQ4NjY3._V1_FMjpg_UX1000_.jpg",
    summary: "Undercover cops in Boston crime.",
    genre: "Crime",
  },
  {
    id: 21,
    title: "Whiplash",
    year: 2014,
    rating: 8.5,
    image_url: "https://m.media-amazon.com/images/M/MV5BOTA5NDZlZGUtMjAxOS00YTRkLTkwYmMtYWQ0NWEwZDZiNjEzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
    summary: "A drummer faces intense training.",
    genre: "Drama",
  },
  {
    id: 22,
    title: "Guardians of the Galaxy",
    year: 2014,
    rating: 8.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTg2MzI1MTg3OF5BMl5BanBnXkFtZTgwNTU3NDA2MTI@._V1_FMjpg_UX1000_.jpg",
    summary: "Misfits form a space team.",
    genre: "Action",
  },
  {
    id: 23,
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    image_url: "https://m.media-amazon.com/images/M/MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@._V1_FMjpg_UX1000_.jpg",
    summary: "Adventures in a famous hotel.",
    genre: "Comedy",
  },
  {
    id: 24,
    title: "Inglourious Basterds",
    year: 2009,
    rating: 8.3,
    image_url: "https://m.media-amazon.com/images/M/MV5BOTJiNDEzOWYtMTVjOC00ZjlmLWE0NGMtZmE1OWVmZDQ2OWJhXkEyXkFqcGdeQXVyNTIzOTk5ODM@._V1_FMjpg_UX1000_.jpg",
    summary: "WWII alternate history.",
    genre: "War",
  },
  {
    id: 25,
    title: "La La Land",
    year: 2016,
    rating: 8.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_FMjpg_UX1000_.jpg",
    summary: "Romance of jazz and dreams.",
    genre: "Musical",
  },
  {
    id: 26,
    title: "The Social Network",
    year: 2010,
    rating: 7.7,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTM2ODk0NDAwMF5BMl5BanBnXkFtZTcwNTM1MDc2Mw@@._V1_FMjpg_UX1000_.jpg",
    summary: "Creation of Facebook.",
    genre: "Biography",
  },
  {
    id: 27,
    title: "The Wolf of Wall Street",
    year: 2013,
    rating: 8.2,
    image_url: "https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_FMjpg_UX1000_.jpg",
    summary: "Stockbroker's rise and fall.",
    genre: "Biography",
  },
  {
    id: 28,
    title: "Deadpool",
    year: 2016,
    rating: 8.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BYzE5MjY1ZDgtMTkyNC00MTMyLThhMjAtZGI5OTE1NzFlZGJjXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    summary: "Antihero's unconventional journey.",
    genre: "Action",
  },
  {
    id: 29,
    title: "Avatar",
    year: 2009,
    rating: 7.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTYwOTEwNjAzMl5BMl5BanBnXkFtZTcwODc5MTUwMw@@._V1_FMjpg_UX1000_.jpg",
    summary: "Humans on a distant planet.",
    genre: "Sci-Fi",
  },
  {
    id: 30,
    title: "The Hobbit",
    year: 2012,
    rating: 7.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTcwNTE4MTUxMl5BMl5BanBnXkFtZTcwMDIyODM4OA@@._V1_FMjpg_UX1000_.jpg",
    summary: "A journey to reclaim a kingdom.",
    genre: "Adventure",
  },
  {
    id: 31,
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    image_url: "https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    summary: "An underground fight club story.",
    genre: "Drama",
  },
  {
    id: 32,
    title: "The Lion King 2",
    year: 1998,
    rating: 6.5,
    image_url: "",
    summary: "Sequel to The Lion King.",
    genre: "Animation",
  },
  {
    id: 33,
    title: "Black Panther",
    year: 2018,
    rating: 7.3,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_FMjpg_UX1000_.jpg",
    summary: "A superhero's kingdom.",
    genre: "Action",
  },
  {
    id: 34,
    title: "Joker",
    year: 2019,
    rating: 8.4,
    image_url: "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
    summary: "Origin of the Joker.",
    genre: "Crime",
  },
  {
    id: 35,
    title: "The Revenant",
    year: 2015,
    rating: 8.0,
    image_url: "",
    summary: "A man fights for survival.",
    genre: "Adventure",
  },
  {
    id: 36,
    title: "Spider-Man: Homecoming",
    year: 2017,
    rating: 7.4,
    image_url: "https://m.media-amazon.com/images/M/MV5BNTk4ODQ1MzgzNl5BMl5BanBnXkFtZTgwMTMyMzM4MTI@._V1_FMjpg_UX1000_.jpg",
    summary: "Young Spider-Man's adventures.",
    genre: "Action",
  },
  {
    id: 37,
    title: "Gravity",
    year: 2013,
    rating: 7.7,
    image_url: "https://m.media-amazon.com/images/M/MV5BNjE5MzYwMzYxMF5BMl5BanBnXkFtZTcwOTk4MTk0OQ@@._V1_FMjpg_UX1000_.jpg",
    summary: "Survival in space.",
    genre: "Sci-Fi",
  },
  {
    id: 38,
    title: "Wonder Woman",
    year: 2017,
    rating: 7.4,
    image_url: "",
    summary: "A superhero's origin.",
    genre: "Action",
  },
  {
    id: 39,
    title: "Frozen",
    year: 2013,
    rating: 7.4,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTQ1MjQwMTE5OF5BMl5BanBnXkFtZTgwNjk3MTcyMDE@._V1_FMjpg_UX1000_.jpg",
    summary: "A magical winter tale.",
    genre: "Animation",
  },
  {
    id: 40,
    title: "The Martian",
    year: 2015,
    rating: 8.0,
    image_url: "https://m.media-amazon.com/images/M/MV5BMTc2MTQ3MDA1Nl5BMl5BanBnXkFtZTgwODA3OTI4NjE@._V1_FMjpg_UX1000_.jpg",
    summary: "An astronaut stranded on Mars.",
    genre: "Sci-Fi",
  },
]

// Helper functions for filtering and searching
export const getUniqueGenres = (): string[] => {
  const genres = movies.map((movie) => movie.genre)
  return [...new Set(genres)].sort()
}

export const getMovieById = (id: number): Movie | undefined => {
  return movies.find((movie) => movie.id === id)
}

export const getMoviesByGenre = (genre: string): Movie[] => {
  return movies.filter((movie) => movie.genre === genre)
}

export const searchMovies = (query: string): Movie[] => {
  const lowercaseQuery = query.toLowerCase()
  return movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(lowercaseQuery) ||
      movie.summary.toLowerCase().includes(lowercaseQuery) ||
      movie.genre.toLowerCase().includes(lowercaseQuery),
  )
}

export const getFeaturedMovies = (): Movie[] => {
  // Return top-rated movies for the hero section
  return movies
    .filter((movie) => movie.rating >= 8.5)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)
}
