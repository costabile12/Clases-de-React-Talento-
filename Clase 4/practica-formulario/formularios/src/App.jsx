import { FormularioControlado } from "./components/FormularioControlado"
import { FormularioHook } from "./components/FormularioHook"
import { FormularioNoControlado } from "./components/FormularioNoControlado"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { byPrefixAndName } from '@fortawesome/fontawesome-svg-core/import.macro' // <-- import styles to be used
import './App.css'

function App() {


  return (
    <>
      <FormularioControlado />
      <hr />
      <FontAwesomeIcon icon={byPrefixAndName.fas['user']} />
      <hr />

      <FormularioHook />
      <hr />
      <FormularioNoControlado />
    </>
  )
}

export default App
