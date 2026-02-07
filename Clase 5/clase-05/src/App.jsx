import { Boton } from "./components/Boton"
import { DragonBall } from "./components/DragonBall"
import { Saludo } from "./components/Saludo"
import { Usuario } from "./components/Usuario"

function App() {

  const mostrarAlert = () => {alert("Hola Mundo!!!")}

  return (
    <>
      <Saludo nombre = "Nicolas" />
      <Saludo nombre = "Julieta" />
      <Saludo nombre = "Luz" />

      <Usuario nombre="Nicolas" edad={44} />
      <Usuario nombre="Julieta" edad={45} />

      <Boton 
      texto="Ingresar"
      onClick={mostrarAlert}/>
    
      <DragonBall />
    </>
  )
}

export default App
