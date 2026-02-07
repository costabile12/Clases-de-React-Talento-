import { useState, useRef, useMemo, useCallback } from 'react'
import { searchMovies } from '../services/movie'
// Customhooks -> va hacer el feching de datos
export const useMovie = ({ search, sort }) => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const previousSearch = useRef(search)

  // use callback es lo mismo que el usememo pero pensado para funciones
  const getMovies = useCallback(async ({ search }) => {
    if (search === previousSearch.current) return
    try {
      setLoading(true)
      setError(null)
      previousSearch.current = search
      const newMovies = await searchMovies({ search })
      setMovies(newMovies)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])
  // Este es un calculo que queremos memorizar, que la evite y la haga cunado cambia cierta informacion
  // const sortedMovies = sort ? [...movies].sort((a,b)=> a.title.localeCompare(b.title)) : movies

  const sortedMovies = useMemo(() => {
    return sort
      ? [...movies].sort((a, b) => a.title.localeCompare(b.title))
      : movies
  }, [sort, movies]) // aca le estamos diciendo que cuando cambie el sort o cuando cambie las peliculas haga el calculo

  return { movies: sortedMovies, getMovies, loading, error }
}
