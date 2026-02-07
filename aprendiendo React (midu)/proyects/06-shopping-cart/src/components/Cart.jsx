import { CartIcon, ClearCartIcon } from './Icons'
import { useId } from 'react'
import './Cart.css'
import { useCart } from '../hooks/useCart'

function CartItem ({ thumbnail, title, price, quantity, addToCart }) {
  return (
    <li>
      <img src={thumbnail} alt={title} />
      <div>
        <strong>{title}</strong> - ${price}
      </div>
      <footer>
        <small>Qty: {quantity}</small>
        <button onClick={addToCart}>+</button>
      </footer>
    </li>
  )
}

export function Cart () {
  const cartCheckBox = useId()
  const { cart, cleanCart, addToCart } = useCart()

  return (
    <>
      <label className='cart-button' htmlFor={cartCheckBox}>
        <CartIcon />
      </label>
      <input id={cartCheckBox} type='checkbox' hidden />

      <aside className='cart'>
        <ul>
          {
                        cart.map(product => (
                          <CartItem
                            key={product.id}
                            {...product}
                            addToCart={() => addToCart(product)}
                          />
                        ))
                    }
        </ul>

        <button onClick={cleanCart}><ClearCartIcon /></button>

      </aside>
    </>
  )
}
