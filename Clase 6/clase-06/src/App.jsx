import { Header } from './components/Header';
import {Footer} from './components/Footer';
import {RandomUser} from './components/RandomUser'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container } from 'react-bootstrap'


import {Home} from "./pages/Home";
import {Clientes} from "./pages/Clientes";
import {Productos}from "./pages/Productos";
import {Servicios} from "./pages/Servicios";
import {Contacto} from "./pages/Contacto";

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {


  return (
    // <div>
    //   <RandomUser />
    // </div>

    <Router>
        <Header />

        <Container>

            <Routes>

                <Route path='/' element={<Home/>} />

                <Route path='/contacto' element={<Contacto/>} />

                <Route path='/productos' element={<Productos/>} />

                <Route path='/servicios' element={<Servicios/>} />

                <Route path='/clientes' element={<Clientes/>}/>
                
            </Routes>

        </Container>

        <Footer />
    </Router>
  )
}

export default App
