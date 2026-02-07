import React from "react";
import { Boton } from "./Boton";
export const Tarjeta = ( {titulo, descripcion, botonTexto} ) => {

    // const estilos = {
    //     backgroundColor : "white",
    //     padding : "10px",
    //     textAlign: "center",
    //     borderRadius: "15px",
    //     color: "black",
    //     margin: "30px",

    // }

    return (
        // <div style={{...estilos}}>
        <div className="py-8 px-6 text-center bg-stone-200 rounded-2xl"> 
            <h2 className="font-sans text-xl mb-[16px] font-bold">{titulo}</h2>
            <p className="font-sans mb-[16px] text-sm">{descripcion}</p>
            <Boton 
            texto={botonTexto} 
            color= "#111" />
            
        </div>
    )
}