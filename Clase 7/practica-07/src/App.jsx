import {Route, Routes, BrowserRouter, Navigate} from "react-router-dom"
import { useContext } from "react"

import { Header } from "./components/Header"
import { Main } from "./components/Main"
import { Footer } from "./components/Footer"
import { RutaProtegida } from "./components/RutaProtegida"

import {Home} from "./pages/Home"
import { Productos } from "./pages/Productos"
import { ProductoDetalle} from "./pages/ProductoDetalle"
import { Admin } from "./pages/Admin"
import { Carrito } from "./pages/Carrito"
import { Login } from "./pages/Login"
import {  useAuthContext } from "./context/AuthContext"

import 'bootstrap/dist/css/bootstrap.min.css';
import { AdminContext } from "./context/AdminContext"


function App() {

  const {token} = useAuthContext();

  const {agregarProducto} = useContext(AdminContext)

  return (
  

  
    <div className="d-flex flex-column min-vh-100">
    <BrowserRouter>
      <Header />

      
        <Main>
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/productos" element={<Productos />}/>
            <Route path="/productos/:id" element={<ProductoDetalle />} />

            {/* RUTAS PROTEGIDAS */}
            <Route path="/admin" element={
              <RutaProtegida >
                <Admin onAgregar={agregarProducto}/>
              </RutaProtegida>
            } />
{/* 
             <Route path="/carrito" element={
              <RutaProtegida isAuthenticated={isAuthenticated}>
                <Carrito />
              </RutaProtegida>
            } /> */}

            <Route path="/carrito" element={
              token ? <Carrito />:<Navigate to="/login" replace />
            }
            />

            <Route path="/login" element={<Login />}/>

          </Routes>
        </Main>
    </BrowserRouter>


      <Footer />
    </div>
  
  )
}

export default App
