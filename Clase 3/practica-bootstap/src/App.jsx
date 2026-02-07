import React from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";


import { Header } from './components/Header.jsx'
import { Main } from './components/Mains.jsx';
import { Gallery } from './components/Gallery.jsx';
import { Footer } from './components/Footer.jsx';

function App() {
 

  return (
    <div className="App min-vh-100 d-flex flex-column justify-content-between" >
      <Header />
      <Main />
      <Gallery />
      <Footer />
    </div>
  )
}

export default App
