import './App.css'
import { Movies } from './components/Movies'
import { useMovie } from './hooks/useMovie'
import { useState, useEffect, useRef, useCallback } from 'react'
import debounce from 'just-debounce-it'
// import { useRef } from "react" // Es un hook que te permite crear una referencia mutable que persiste durante todo el ciclo de vida del componente, es util para guardad cualquier valor que puedas mutar, ej: un contador, un identificador, un elemento del dom. Y que cada vez que cambia NO vuelve a renderizar el componente(esto ultimo lo hace diferente al useSate ya que este renderiza cada vez que cambia)

function useSearch () {
  const [search, updateSearch] = useState('')
  const [error, setError] = useState(null)
  const isFirstInput = useRef(true)

  useEffect(() => {
    if (isFirstInput.current) {
      isFirstInput.current = search === ''
      return
    }

    if (search === '') {
      setError('No se puede buscar una película vacía')
      return
    }

    if (search.match(/^\d+$/)) {
      setError('No se puede buscar una película con un número')
      return
    }

    if (search.length < 3) {
      setError('La búsqueda debe tener al menos 3 caracteres')
      return
    }

    setError(null)
  }, [search])

  return { search, updateSearch, error }
}

function App () {
  const [sort, setSort] = useState(false);

  const { search, updateSearch, error } = useSearch();
  const { movies, getMovies, loading } = useMovie({ search, sort });

  const debouncedGetMovies = useCallback(
    debounce((search) => {
      console.log("search", search);
      getMovies({ search });
    }, 300),
    [getMovies]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    getMovies({ search });
  };

  const handleChange = (e) => {
    const newSearch = e.target.value; // para asegurarnos que el queary esta usando el valor correcto, sino detecta el estado anterior
    updateSearch(newSearch);
    debouncedGetMovies(newSearch);
  };

  const handleSort = () => {
    setSort(!sort);
  };

  return (
    <div className="page">
      <header>
        <h1>Buscador de películas</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            style={{
              border: "1px solid transparent",
              borderColor: error ? "red" : "transparent",
            }}
            onChange={handleChange}
            value={search}
            name="search"
            type="text"
            placeholder="Avengers, Star Wars, The Matrix..."
          />
          {/* ref={inputRef} */}
          <input type="checkbox" onChange={handleSort} checked={sort} />
          <button type="submit">Buscar</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </header>

      <main>{loading ? <p>Loading...</p> : <Movies movies={movies} />}</main>
    </div>
  );
}

export default App
