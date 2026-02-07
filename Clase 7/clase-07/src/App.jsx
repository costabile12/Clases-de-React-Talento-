import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { RutasProtegidas } from './components/RutaProtegida';


import { Header } from "./components/Header"
import { Footer } from "./components/Footer"

import { Inicio } from "./paginas/Inicio"
import { Login } from "./paginas/Login"
import { Productos } from "./paginas/Productos"
import { Perfil } from "./paginas/Perfil"
import { Admin } from "./paginas/Admin"
import { NoEncontrado } from "./paginas/NoEncontrado"
function App() {
  

  return (
    <>
      <Header />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Inicio />} />
           <Route path="/login" element={<Login />} />  {/*El login nunca puede estar protegido  */}
          <Route path="/productos" element={<Productos />} />

                  {/* Query param: /perfil:id} */}
          <Route path='/perfil/:id' element={
            <RutasProtegidas>
              <Perfil />
            </RutasProtegidas>
          } />

          <Route path='/admin' element={
            <RutasProtegidas>
              <Admin />
            </RutasProtegidas>
          } />
  
          <Route path='*' element={
            <NoEncontrado /> 
          } />     

        </Routes>
      </BrowserRouter>

      <Footer />
    </>
  )
}

export default App
