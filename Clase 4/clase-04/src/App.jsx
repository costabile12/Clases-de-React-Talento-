
import './App.css'

import {Contador} from "./components/Contador.jsx";
import { MostrarTexto } from './components/MostrarTexto.jsx';
import { BotonClick } from './eventos/BotonClick.jsx';
import { CajaMouse } from './eventos/CajaMouse.jsx';
import { FormularioControlado } from './formularios/FormularioControlado.jsx';

function App() {
  

  return (
    <>
      <Contador />
      <hr/>
      <MostrarTexto />
      <hr />
      <BotonClick />
      <hr />
      <CajaMouse />
      <hr />
      <FormularioControlado />
    </>
  )
}

export default App
