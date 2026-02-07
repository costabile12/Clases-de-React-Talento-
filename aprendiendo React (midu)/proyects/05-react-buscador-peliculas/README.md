Enunciado
Crea una aplicación para buscar películas

API a usar: - https://www.omdbapi.com/ Consigue la API Key en la propia página web registrando tu email.

API KEY = f0e21770

Requerimientos:

✅ Necesita mostrar un input para buscar la película y un botón para buscar.

✅ Lista las películas y muestra el título, año y poster.

✅ Que el formulario funcione

✅ Haz que las películas se muestren en un grid responsive.

✅ Hacer el fetching de datos a la API

Primera iteración:

✅ Evitar que se haga la misma búsqueda dos veces seguidas.

✅ Haz que la búsqueda se haga automáticamente al escribir.

✅ Evita que se haga la búsqueda continuamente al escribir (debounce)


// Water.css
Water.css es una colección de estilos CSS para hacer que sitios web sencillos como este sean un poco más atractivos

Ahora puede escribir su sitio estático simple con un bonito HTML semántico, y Water.css gestionará el estilo por usted.


// Hook useRef

  // const inputRef = useRef()

  // const handleSubmit = (event) => {
  //   event.preventDefault()
  //   /*
  //   const value = inputRef.current.value // cada bez que queremos acceder al valor de la referencia lo hacemos desde la propiedad "current"
  //   */
  //   const { query } = Object.entries(
  //     new window.FormData(event.target)
  //   ) // si fueran muchos inpust lo hacemos asi
  //   //const query = fields.get('query')
  //   console.log(query);

  // } // ESTA FORMA Y EL useRef es no controlada


  // useMemo y useCallback

  useMemo ->  calculo que queremos memorizar, que la evite y la haga cunado cambia cierta informacion -> cuando queremos memorizar un valor
   
   Ej) 
      useMemo(()=> {
        return sort ? 
        [...movies].sort((a,b)=>a.title.localeCompare(b.title)) :
        movies
      },[sort, movies])

  useCallback -> es lo mismo que el useMemo pero pensado para devolver funciones

    Ej)
      const getMovies = useCallback(async ({search}) => {
        if (search === previousSearch.current) return
        try {
            setLoading(true)
            setError(null)
            previousSearch.current = search
            const newMovies = await searchMovies({search})
            setMovies(newMovies)
        } catch (e) {
            setError(e.message)
        } finally {
            setLoading(false)
        }
    },[])  



// debounce -> pnpm i just-debounce-it -E