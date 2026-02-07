import React, { useState } from "react";
import { createContext } from "react";
// Crear el contexto
export const CartContext = createContext();

// Proveedor del contexto
export const CartProvider = ({children}) => {
    const [carrito, setCarrito] = useState([]);

    //Agregar al carrito
    const agregarAlCarrito = (product) => {
        setCarrito((prevCarrito)=> {
            const exist = prevCarrito.find(item => item.id === product.id);
             // Si ya existe, aumentar la cantidad
            if(exist) {
                return prevCarrito.map(item => item.id === product.id ? {...item, cantidad:item.cantidad + 1}: item);
            }
            // Si no existe agregar con la cantidad de 1
            return [...prevCarrito, {...product, cantidad:1}]
        })
    };

    //Eliminar por ID 
    const eliminarDelCarrito = (product) => {
        setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== product.id ))
    };

    // Vaciar el carrito
    const vaciarCarrito = () => {
        setCarrito([]);
    };

    return(
        <CartContext.Provider value={{carrito, agregarAlCarrito, eliminarDelCarrito, vaciarCarrito}}>
            {children}
        </CartContext.Provider>
    )
}