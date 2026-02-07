import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export function useCart () {
  const cart = useContext(CartContext)
  // Es buena practica en los customHooks que consumen un contexto es revistar si el contexto que ha leido es undefine
  if (cart === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }

  return cart
}
