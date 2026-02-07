import { Header } from "./components/Header"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Footer } from "./components/Footer";
import {Main} from "./components/Main"
 function App() {


  return (
    <div className="App d-flex flex-column  min-vh-100">
      <Header />
      <Main />
      <Footer />
    </div>
  )
}

export default App
