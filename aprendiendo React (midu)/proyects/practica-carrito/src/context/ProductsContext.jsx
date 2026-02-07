import { createContext, useCallback, useEffect, useState } from 'react'
import { getProductsAPI } from '../services/products.service'

export const ProductsContext = createContext()

export function ProductsProvider ({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProducts = useCallback(async (category = null) => {
    setLoading(true)
    setError(null)
    try {
      const data = await getProductsAPI(category)
      setProducts(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Carga Inicial de todos los productos
  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return (
    <ProductsContext.Provider value={{ products, loading, error, fetchProducts }}>
      {children}
    </ProductsContext.Provider>
  )
}
