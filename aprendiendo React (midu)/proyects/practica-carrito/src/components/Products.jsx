import { ProductCard } from './ProductCard'
import { useProducts } from '../hooks/useProducts'
import { useFilters } from '../hooks/useFilters'

export function Products () {
  const { loading, error } = useProducts()
  const { filteredProducts } = useFilters()

  if (loading) return <p>Cargando...</p>

  if (error) return <p>Error: {error}</p>

  return (
    <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mx-16 my-8'>
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  )
}
