import { useContext } from 'react'
import { ProductsContext } from '../context/ProductsContext'

export function useProducts () {
  const products = useContext(ProductsContext)

  if (!products) throw new Error('useProducts debe usarse dentro de un ProductsProvider')

  return products
}
