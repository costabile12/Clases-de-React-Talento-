import React from "react"
import { Header } from "./components/Header"
import { Nav } from "./components/Nav"
import { Main } from "./components/Main"
import { Footer } from "./components/Footer"
import { Gallery } from "./components/Gallery"


function App() {


  return (
    <div className="flex flex-col  min-h-screen">
      
        <Header />      
        <Nav />


      <div className="grow flex flex-col ">
        <Main />
        <Gallery />
      </div>

      
      <Footer />
    </div>
  )
}

export default App