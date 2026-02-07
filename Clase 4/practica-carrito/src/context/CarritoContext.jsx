import React from "react";
import { createContext, useState, useEffect } from "react";
//Paso 1
// Crear el contexto
export const CarritoContext = createContext();

// Proveedor de contexto
export const CarritoProvider = ( {children} ) => {

    const [carrito, setCarrito] = useState(()=>{
        const savedCarrito = localStorage.getItem("cart");
        return savedCarrito ? JSON.parse(savedCarrito) : [];
    });

    const addToCart = (producto) => {

    // Verifico si se encuentra en el carrito 
    const existe = carrito.find(item => item.id === producto.id);

    if(existe) {
        //Si ya está, aumentamos la cantidad
        setCarrito(
        carrito.map(item => item.id === producto.id ?
            {...item, cantidad: item.cantidad+1}: item )
        );
    }
    else {
        // Si no está en el carrito
        setCarrito([...carrito, {...producto, cantidad: 1}]);
    }
    };



    const handleClean = () => {
    setCarrito([]);
    }

    const handleRemove = (id) => {
    let newCart = carrito.filter(p => p.id != id);
    setCarrito(newCart);
    }

    const handleDecrease = (id) => {
    setCarrito(
        // mAPEO EL CARRITO y devuelvo uno nuevo con la cantidad reducida y si la cantidad de algun item es menor que cero lo quita del carrito
        carrito.map(
        item => item.id === id ? {...item, cantidad: item.cantidad-1}:item)
        .filter(item => item.cantidad > 0) 
    )
    
    }

    const handleIncrease = (id) => {
    setCarrito(
        carrito.map(
        item => item.id === id ? {...item, cantidad: item.cantidad+1}:item
        )
    )
    }

    useEffect(()=> {
        localStorage.setItem("cart",JSON.stringify(carrito))
    },[carrito])

    return(
        <CarritoContext.Provider value={{carrito, addToCart, handleClean, handleDecrease, handleIncrease, handleRemove}}>
            {children}
        </CarritoContext.Provider>
    );
};