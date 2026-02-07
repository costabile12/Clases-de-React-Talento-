import { createContext } from 'react'
import { useCartReducer } from '../hooks/useCartReducer'

export const CartContext = createContext()

// la dependencia de usar react context es minima
export function CartProvider ({ children }) {
  const { addToCart, removeFromCart, cleanCart, state } = useCartReducer()

  return (
    <CartContext.Provider value={{ cart: state, addToCart, cleanCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}
