import React from "react";

export const TarjetaProyecto = ({name, rol, image, buttonText = "Read more"}) => {
    
    const mostrarMensaje = () => {
        console.log(`Explorando ${name}`);
    }
    
    
    return(

        <div className="flex flex-row items-center justify-center gap-3 rounded-4xl shadow-lg shadow-gray-600 bg-indigo-950 md: w-96">
            <img src={image} alt={name} className="w-25 h-25 rounded-full overflow-hidden object-cover"/>
            <div className="flex flex-col items-center gap-2 p-4">
                <h2 className="font-bold text-xl text-white">{name}</h2>
                <h3 className="font-mono text-cyan-500">{rol}</h3>
                <button onClick={mostrarMensaje} className=" px-4 py-2 bg-cyan-500 rounded-3xl text-white font-semibold cursor-pointer text-shadow-2xs text-shadow-black transition-all hover:bg-linear-to-br from-cyan-300 via-cyan-500 to-cyan-700 boton-iluminado  ">{buttonText}</button>
            </div>

            
        </div>

        

    );
}