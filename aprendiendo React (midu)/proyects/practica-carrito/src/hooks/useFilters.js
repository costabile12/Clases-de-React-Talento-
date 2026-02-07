import { useContext } from 'react'
import { ProductsContext } from '../context/ProductsContext'
import { FiltersContext } from '../context/FiltersContext'

export function useFilters () {
  const { products } = useContext(ProductsContext)
  const { filters } = useContext(FiltersContext)

  const filterProducts = (products) => {
    return products.filter(product => {
      return (
        Number(product.price) >= filters.minPrice && (
          filters.category === 'all' ||
                    product.category === filters.category
        )
      )
    })
  }

  const filteredProducts = filterProducts(products)

  return { filteredProducts }
}
