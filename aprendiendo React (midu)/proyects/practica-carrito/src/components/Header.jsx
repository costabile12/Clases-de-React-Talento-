import { Filters } from './Filters'

export function Header () {
  return (
    <header className='flex flex-col justify-center items-center'>
      <h1 className='my-4 text-4xl text-white font-bold'>Carrito de compras 🛒</h1>
      <Filters />
    </header>

  )
}
