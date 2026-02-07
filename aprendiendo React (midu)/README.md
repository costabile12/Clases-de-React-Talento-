// Instalar lo minimo de vite y que tu lo configures para hacer el punto de entrada de la aplicacion

// VaniLla - JS

// npm i @vitejs/plugin-react -E (-E para que tenga la version exacta)

// npm i @vitejs/plugin-react -E

// crear archivo vite.config.js 
//        |
//        |->   import { defineConfig } from "vite";
//              import react from "@vitejs/plugin-react"
//
//              export default defineConfig({
//                  plugins: [react()]
//              })

// Configularmos el main.js
/*
import {createRoot} from "react-dom/client"

const root = createRoot(document.getElementById("app"))
root.render(<h1>Hello world</h1>) 

¡Cambiamos la extencion del archivo a jsx en el main y modificamos el index! 
//
*/

// IMPORTANTE HACER TESTING
npm init playwright@latest


// useCallbak -> Su función principal es memorizar una función para que no se vuelva a crear en cada renderizado del componente, a menos que sus dependencias cambien. 


Escenario,¿Usar useCallback?,Razón
Una función simple que solo se usa dentro de un onClick de un botón normal.,No,El costo de memorizar es mayor que el beneficio.
Una función que se pasa a un componente hijo envuelto en React.memo.,Sí,Evita renderizados innecesarios del hijo.
Una función que es dependencia de un useEffect.,Sí,Evita ejecuciones infinitas o innecesarias del efecto.
Funciones en contextos (Context API) que cambian seguido.,Sí,Evita que todos los consumidores del contexto se actualicen por una referencia nueva.