import { CartContext } from '../context/CartContext'
import { useContext } from 'react'

export function ItemCart ({ product }) {
  const { addToCart, removeFromCart } = useContext(CartContext)

  return (
    <li className='flex flex-col justify-between items-center gap-4 border-b border-gray-300 py-5'>
      <img src={product.image} alt={product.title} className='w-36 h.36' />
      <div className='text-neutral-700'>
        <strong>{product.title} - ${product.price}</strong>
      </div>
      <div className='flex gap-5 items-center justify-center w-full'>
        <button
          className='shadow px-2 cursor-pointer font-bold rounded hover:bg-neutral-200 transition-colors'
          onClick={() => removeFromCart(product)}
        >
          -
        </button>
        {product.cantidad}
        <button
          className='shadow px-2 cursor-pointer font-bold rounded hover:bg-neutral-200 transition-colors'
          onClick={() => addToCart(product)}
        >
          +
        </button>
      </div>
    </li>
  )
}
