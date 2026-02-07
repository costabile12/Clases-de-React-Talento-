import './App.css'
import {useCatImage} from './hooks/useCatImage'
import {useCatFact} from './hooks/useCatFact'
import { Otro } from './components/Otro'


export const App = () => {
  const {fact, refreshFact} = useCatFact()
  const {imageUrl} = useCatImage({fact})

  const handleClick = async () => {
    refreshFact()
  }
  //if (factError) return <p>{factError}</p>
  return (
    <main>
      <h1>App de gatos</h1>
      <button 
      onClick={handleClick}
      style={{margin:"0 0 20px 0", borderRadius: "8px", padding: "5px 7px", cursor:'pointer'}}>Get new fact</button>
      <section className='containerFactImg'>
        {fact && <p>{fact}</p>}
        {imageUrl && <img src={`${imageUrl}`} alt='Image stracted using the firts word' />}
        

      </section>
      <section className='contenedorGrid'>
        <Otro />
        <Otro />
        <Otro />
      </section>
    </main>
  )
}
