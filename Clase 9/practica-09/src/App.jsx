import {Header} from "./components/Header"
import { Main } from "./components/Main"
import { Footer } from "./components/Footer"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import "./App.css"
import { Home } from "./pages/Home"
import { RopaMasculina } from "./pages/RopaMasculina"
import { RopaFemenina } from "./pages/RopaFemenina"
import { Electronica } from "./pages/Electronica"
import { Joyeria } from "./pages/Joyeria"
import { Contacto } from "./pages/Contact"
import { About } from "./pages/About"

function App() {


  return (
  <Router>
    <div className="min-h-screen flex flex-col">
      <Header /> 
      <Main>
        <Routes>
          <Route path="/" element={<Home />}/>  
          <Route path="/ropa-masculina" element={<RopaMasculina />} />
          <Route path="/ropa-femenina" element={<RopaFemenina />} />
          <Route path="/electronica" element={<Electronica />} />
          <Route path="/joyeria" element={<Joyeria />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/servicio" element={<About />} />
        </Routes>  
      </Main> 
      <Footer />
    </div>
  </Router>

  )
}

export default App
