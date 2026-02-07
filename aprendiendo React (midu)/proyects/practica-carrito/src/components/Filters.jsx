import { useId, useContext } from 'react'

import { FiltersContext } from '../context/FiltersContext'

export function Filters () {
  const { filters, setFilters } = useContext(FiltersContext)

  const minPriceId = useId()
  const categoryId = useId()

  const handleCategoryChange = (e) => {
    setFilters(prevState => ({
      ...prevState,
      category: e.target.value
    }))
  }

  const handleMinPriceChange = (e) => {
    setFilters(prevState => ({
      ...prevState,
      minPrice: Number(e.target.value)
    }))
  }

  return (
    <form className='flex justify-center items-center gap-12 px-4 py-2 my-4 text-white'>
      <div className='flex justify-center items-center gap-4 font-bold'>
        <label htmlFor={minPriceId}>Precio</label>
        <input
          name='minPrice'
          id={minPriceId}
          type='range'
          value={filters.minPrice}
          onChange={handleMinPriceChange}
          min={0}
          max={1000}
          className='cursor-pointer'
          step={0.01}
        />
        <span>${filters.minPrice}</span>
      </div>
      <div className='flex justify-center items-center gap-4 font-bold'>
        <label htmlFor={categoryId}>
          <select id={categoryId} value={filters.category} onChange={handleCategoryChange} className='border-2 border-white bg-neutral-700 rounded-md px-1 py-1 cursor-pointer'>
            <option value='all'>Todos</option>
            <option value="men's clothing">Ropa Masculina</option>
            <option value="women's clothing">Ropa Femenina</option>
            <option value='jewelery'>Joyería</option>
            <option value='electronics'>Electrónica</option>
          </select>
        </label>
      </div>
    </form>
  )
}
