import { createContext } from "react";

export const AdminContext = createContext();

export const AdminProvider = ({children}) => {
    
    const agregarProducto = async (producto) => {
        try {
        const res = await fetch('https://69029238b208b24affe67e78.mockapi.io/producto', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify(producto),
        }
        )
        if (!res.ok) {
            throw new Error("Error al agregar producto");
        }

        const data = await res.json();
        console.log('Producto agregado:', data);
        alert('Producto agregado correctamente');

        } catch (error) {
            console.error(error.message);
            alert('Hubo un problema al agregar el producto');
        }
    }
    
    return (
        <AdminContext.Provider value={{agregarProducto}}> 
            {children}
        </AdminContext.Provider>
    )
}