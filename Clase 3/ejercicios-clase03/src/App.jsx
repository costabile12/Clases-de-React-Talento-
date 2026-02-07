import React from 'react'
import { Main } from './components/Main'
import { Header } from './components/Header'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'

function App() {

  const miembros = [
    {
      name: "Juan Perez",
      rol: "Frontend Developer",
      img: "https://picsum.photos/200/300?1"
    
    },
    {
      name: "Maria Gomez",
      rol: "Backend Developer",
      img: "https://picsum.photos/200/300?2"
    },
    {
      name: "Carlos Sanchez",
      rol: "Fullstack Developer",
      img: "https://picsum.photos/200/300?3"
    }
  ] 

  return (
    <div className="flex flex-col min-h-screen bg-gray-200">
      <Header />
      <Nav />
      <Main miembros={miembros} />
      <Footer />
    </div>
  )
}

export default App
