import React from "react"

export const Boton = ({texto, onClick}) => {
    return(
        <button 
            onClick={onClick}
            className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 my-3 rounded cursor-pointer">
            {texto}
        </button>
    )
}