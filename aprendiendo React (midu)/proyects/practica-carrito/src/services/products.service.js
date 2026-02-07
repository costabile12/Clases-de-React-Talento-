const API = 'https://fakestoreapi.com/products'

export const getProductsAPI = async (category = null) => {
  const url = category ? `${API}/category/${category}` : API

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error('Error al cargar productos')
  }

  return await res.json()
}
