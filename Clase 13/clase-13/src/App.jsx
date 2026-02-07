import { Header } from "./components/Header"
import { Infaltables } from "./pages/Infaltables"
import { Ofertas } from "./pages/Ofertas"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css"
import { Home } from "./pages/Home"
import { Login } from "./pages/Login"
import { Carrito } from "./pages/Carrito"
import { CartProvider } from "./context/CartContext"
import { Footer } from "./components/Footer"
import {CrudProductos} from "./pages/CrudProductos"

function App() {


  return (
    <CartProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/administracion" element={<Login />}/>
          <Route path="/" element={<Home />}/>
          <Route path="/infaltables" element={<Infaltables />} />
          <Route path="/ofertas" element={<Ofertas />}/>
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/crud" element={<CrudProductos />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>

  )
}

export default App
