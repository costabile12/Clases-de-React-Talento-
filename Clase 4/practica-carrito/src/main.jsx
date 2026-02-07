import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CarritoProvider } from './context/CarritoContext.jsx'

// Paso 2 Envolver tu aplicación con el proveedor del contexto


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <CarritoProvider>
        <App />
      </CarritoProvider>
   
  </StrictMode>,
)
