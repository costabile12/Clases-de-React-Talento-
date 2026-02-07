import React from 'react'
import { Header } from './components/Header.jsx';
import { NavBar as Navigation } from './components/Nav.jsx';
import { Main } from './components/Main.jsx';
import { Gallery } from './components/Gallery.jsx';
import { Footer } from './components/Footer.jsx';
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  return (
    <div>
        <Header />
        <Navigation />
        <Main />
        <Gallery />
        <Footer />
    </div>
  )
}

export default App