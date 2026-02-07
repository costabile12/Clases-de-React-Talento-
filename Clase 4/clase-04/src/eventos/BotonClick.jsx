import React from "react";
import { useState } from "react";

export const BotonClick = () => {

    const [mensaje, setMensaje] = useState("");
    
    const handleClick = () =>{
        setMensaje("Hola Mundo!!!")
    };
    
    return(
        <div className="my-7 mx-auto w-max border p-5 bg-linear-to-br from-cyan-600 to-cyan-300 text-2xl text-white rounded-4xl text-center">
            <button className="px-5 py-3 rounded-3xl text-zinc-800 bg-neutral-100 cursor-pointer mb-3 hover:bg-sky-200" onClick={handleClick}>Hace Click!!!!</button>
            <p className="font-mono text-shadow-lg/40">{mensaje}</p>
        </div>
    );
};