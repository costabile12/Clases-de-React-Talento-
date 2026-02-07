import { useContext } from 'react'
import { AddToCartIcon, DeleteProductFromCard } from './Icons'
import { CartContext } from '../context/CartContext'

export function ProductCard ({ product }) {
  const { addToCart, cart, deleteProductFromCard } = useContext(CartContext)

  const isProductInCart = cart.find(item => item.id === product.id)

  return (
    <li className='border-2 border-white rounded-2xl bg-neutral-700'>
      <img src={product.image} alt={product.title} className='w-full h-96 object-contain mb-4 px-2 py-2' />
      <div className='flex flex-col px-4 py-2 mb-4'>
        <strong className='text-white'>{product.title} - ${product.price}</strong>
      </div>
      <div className='flex justify-center my-4'>

        {isProductInCart
          ? (
            <button className='border-2 border-white px-2 py-2 rounded-2xl bg-red-600 cursor-pointer hover:scale-110 hover:bg-red-800 transition-transform' onClick={() => deleteProductFromCard(product)}>
              <DeleteProductFromCard />
            </button>
            )
          : (
            <button className='border-2 border-white px-2 py-2 rounded-2xl bg-blue-600 cursor-pointer hover:scale-110 hover:bg-blue-800 transition-transform' onClick={() => addToCart(product)}>
              <AddToCartIcon />
            </button>
            )}

      </div>
    </li>
  )
}
