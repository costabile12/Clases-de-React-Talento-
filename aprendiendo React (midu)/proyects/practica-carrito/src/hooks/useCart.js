import { useMemo, useState } from 'react'

export function useCart () {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const existIndex = cart.findIndex(item => item.id === product.id)

    if (existIndex >= 0) {
      const newCart = structuredClone(cart)
      newCart[existIndex].cantidad += 1
      setCart(newCart)
    } else {
      setCart([
        ...cart,
        { ...product, cantidad: 1 }
      ])
    }
  }

  const removeFromCart = (product) => {
    const newCart = cart
      .map(item =>
        item.id === product.id
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
      .filter(item => item.cantidad > 0)

    setCart(newCart)
  }

  const deleteProductFromCart = (product) => {
    setCart(cart.filter(item => item.id !== product.id))
  }

  const cleanCart = () => setCart([])

  // ✅ estado derivado
  const precioTotal = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.price * item.cantidad,
      0
    )
  }, [cart])

  return {
    cart,
    precioTotal,
    addToCart,
    removeFromCart,
    deleteProductFromCart,
    cleanCart
  }
}