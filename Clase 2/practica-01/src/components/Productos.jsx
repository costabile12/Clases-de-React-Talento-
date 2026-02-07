import React from "react"

export const Productos = () => {
    const productos = ['Manzanas', 'Peras', 'Naranjas'];
    
    return (
        <div>
            <ul className="list-none">
                {productos.map((producto)=>(
                    <li>{producto}</li>
                ))}

            </ul>
        </div>
    )
}