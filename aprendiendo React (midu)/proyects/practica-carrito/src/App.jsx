import { Products } from './components/Products'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Cart } from './components/Cart'
import { CartProvider } from './context/CartContext'

function App () {
  return (
    <CartProvider>
      <div className='bg-neutral-800 flex flex-col min-h-screen'>
        <Header />
        <Cart />
        <Products />
        <Footer />
      </div>
    </CartProvider>

  )
}

export default App
