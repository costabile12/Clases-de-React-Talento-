import { URL } from '../constants'

export const searchMovies = async ({ search }) => {
  if (search === '') return null

  try {
    const response = await fetch(`${URL}s=${search}`)
    const json = await response.json()
    const movies = json.Search
    return movies?.map((movie) => ({
      id: movie.imdbID,
      title: movie.Title,
      image: movie.Poster,
      year: movie.Year
    }))
  } catch (e) {
    throw new Error('Error serching movies', e)
  }
}
