import React from "react";


export const ListaUsuarios = () => {
    
    const usuarios = ['Nicolas', 'Ezequiel', 'Maria', 'Facundo'];

    return(
        <ul class="list-disc">
            {usuarios.map( (usuario) => ( 
                <li 
                key={usuario}
                
                >
                    {usuario}

                </li>
            ))}
        </ul>
    );
    

}