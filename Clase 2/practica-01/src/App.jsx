import { useState } from "react"
import { ListaUsuarios } from "./components/ListaUsuarios"
import { Botones } from "./components/Botones"
import { Boton } from "./components/Boton"
import { Productos } from "./components/Productos"
import { Tarjeta } from "./components/Tarjeta"

function App() {
  const peliculas = [
    {
      titulo: "Gladiador II",
      descripcion: "Secuela de Gladiador",

    },

    {
      titulo: "Destino Final 6",
      descripcion: "Terror",
    },

    {
      titulo: "Minecraft",
      descripcion: "Game",
    },
  ]

  return (
    <div>

      <ListaUsuarios />
      <Botones />
      <Boton
      texto="Soy un boton"
      color= "blue" />
      <Boton
      texto="Soy otro boton"
      color="black" />

      <h2>Ejercicio 1 (Clase 2)</h2>

      <Productos />

      <h2>Ejercicio 2 (Clase 2)</h2>

      <section className="grid grid-cols-3 gap-6 mx-7 my-16">
        {peliculas.map((pelicula, index)=>(
          <Tarjeta
          key={index}
          titulo= {pelicula.titulo}
          descripcion={pelicula.descripcion}
          botonTexto="Hacer algo" />
          ))}
      </section>



    </div>
  )
}

export default App
