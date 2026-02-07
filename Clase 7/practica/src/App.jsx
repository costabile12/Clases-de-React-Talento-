import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Header } from './components/Header';
import { Main } from './components/Main';
import { Footer } from './components/Footer';
import { Admin } from './pages/Admin';
import { Productos } from './pages/Productos';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ProductoDetalle } from './pages/ProductoDetalle';
import { RutaProtegida } from './components/RutaProtegida';


function App() {



  return (
    <div className=' d-flex flex-column min-vh-100'> 
      <BrowserRouter>
        <Header />
        <Main>
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/productos" element={<Productos />}/>

            
              <Route path="/admin" element={
                <RutaProtegida>
                  <Admin />
                </RutaProtegida>}/>
            
            
            <Route path="/login" element={<Login />} />
            <Route path="/productos/:id" element={<ProductoDetalle />} />


          </Routes>
        </Main>
        <Footer />
      </BrowserRouter>

    </div>
  )
}

export default App
