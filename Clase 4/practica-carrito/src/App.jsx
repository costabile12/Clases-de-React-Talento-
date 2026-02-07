

import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { Navegation } from "./components/Navegation";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

const listaDeProductos = [
  {
    id: 1,
    nombre: "Camiseta Clásica",
    descripcion: "Camiseta de algodón suave, ideal para uso diario.",
    precio: 19.99,
    categoria: "Ropa",
    stock: 150,
    imagen: "https://picsum.photos/200/200?1",
    disponible: true
  },
  {
    id: 2,
    nombre: "Auriculares Inalámbricos",
    descripcion: "Auriculares Bluetooth con cancelación de ruido.",
    precio: 79.50,
    categoria: "Electrónica",
    stock: 75,
    imagen: "https://picsum.photos/200/200?2",
    disponible: true
  },
  {
    id: 3,
    nombre: "Taza de Café Personalizada",
    descripcion: "Taza de cerámica con opción de personalización.",
    precio: 12.00,
    categoria: "Hogar",
    stock: 200,
    imagen: "https://picsum.photos/200/200?3",
    disponible: true
  },
  {
    id: 4,
    nombre: "Libro: 'El Misterio del Faro'",
    descripcion: "Novela de misterio y suspense.",
    precio: 25.75,
    categoria: "Libros",
    stock: 0,
    imagen: "https://picsum.photos/200/200?4",
    disponible: false // Este producto no está disponible por falta de stock
  }
];














  return (
    <>
      <Header />
      <Navegation />
      <Main />
     
      <Gallery 
      productos={listaDeProductos}
      />
      
    </>
  )
}

export default App
