import React from "react";
import { useState } from "react";

export const MostrarTexto = () => {
    
    const [visible, setVisible] = useState(true);
    
    return(
        <div className="w-max mx-auto my-8 px-7 py-5 bg-neutral-700 rounded-2xl text-white text-center">
            {
                // SI ES TRUE SE RENDERIZA, SI ES FALSE NO
                visible && <p className="text-lg mb-3">texto</p>
            }
            <button className="font-semibold px-2 py-2 bg-linear-to-r from-indigo-700 via-indigo-600 to-indigo-500 rounded-2xl cursor-pointer" onClick={()=>setVisible(!visible)} >
                {visible? "Ocultar":"Mostrar"}
            </button>
        </div>
    );
};