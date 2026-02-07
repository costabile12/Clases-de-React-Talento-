import { CartIcon, TrashIcon } from './Icons'
import { useId, useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'

import { ItemCart } from './ItemCart'

export function Cart () {
  const cartButtonId = useId()
  const [cartToggle, setCartToggle] = useState(false)
  

  const handleCart = () => {
    setCartToggle(!cartToggle)
  }

  const { cart, cleanCart, precioTotal } = useContext(CartContext)



  return (
    <>
      <label
        htmlFor={cartButtonId}
        className='border-2 border-white max-w-max px-2 py-2 rounded-2xl cursor-pointer absolute top-6 right-8 hover:scale-110 hover:shadow shadow-white transition-transform'
      >
        <CartIcon />
      </label>
      <input type='checkbox' hidden id={cartButtonId} onClick={handleCart} />

      <div className={`w-screen min-h-screen fixed z-10 backdrop-blur-sm  ${cartToggle ? 'block' : 'hidden'} transition-transform`}>
        <aside className={`fixed right-0 z-20 w-72 h-screen bg-neutral-100 flex flex-col items-center ${cartToggle ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300`}>
          <div className='flex justify-end items-center w-full'>
            <button className='shadow px-1 py-1 rounded-lg mx-4 cursor-pointer' onClick={handleCart}>❌</button>
          </div>
          <div>
            <h3 className='text-neutral-600 font-medium text-xl my-4'>Shopping Cart </h3>
          </div>
        
          <ul className='flex flex-col gap-4 px-4 py-4 flex-1 overflow-y-auto overflow-x-hidden'>
            {cart.map(product => (
              <ItemCart key={product.id} product={product} />
            ))}

          </ul>

          <strong>Total: ${precioTotal.toFixed(2)}</strong>
          <button
            aria-label='Limpiar carrito'
            name='Limpiar carrito'
            className='border-2 px-2 py-2 rounded-2xl text-white bg-red-500 font-bold cursor-pointer hover:scale-110 transition-transform'
            onClick={cleanCart}
          >
            <TrashIcon />
          </button>
        </aside>
      </div>

    </>

  )
}
