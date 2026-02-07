import {BrowserRouter, Routes, Route} from "react-router-dom"
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import { About } from './pages/About'
import { Shop } from "./pages/Shop"
import { Header } from './components/Header'
import { Header2 } from "./components/Header2"
import { Footer } from "./components/Footer"

function App() {


  return (
    <div className="h-screen flex flex-col justify-between">
      <BrowserRouter>

        <Header />

        <main className="grow ">
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/contact' element={<Contact />}/>
            <Route path='/about' element={<About />}/>
            <Route path='/shop' element={<Shop />}/>
          </Routes> 
        </main>


        <Footer />      
      </BrowserRouter>
    </div>
  )
}

export default App
