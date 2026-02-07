import { useState } from "react";

export const Contador = () => {
    
    const [contador, setContador] = useState(0);
    
    return(
        <div className="my-10  mx-auto w-max px-5 py-7 bg-blue-500 text-white rounded-3xl drop-shadow-xl/50">
            <h2 className="text-3xl font-bold text-center mb-6 text-shadow-md/50 ">Contador: {contador} </h2>
            
            <button onClick={() => setContador(contador+1)} className="border font-mono cursor-pointer px-1 py-2 bg-emerald-600 rounded-2xl mx-2 w-max hover:bg-emerald-800">Aumentar</button>
            <button onClick={() => setContador(contador-1)} className="border font-mono  cursor-pointer px-1 py-2 bg-red-600 rounded-2xl mx-2 w-max hover:bg-red-800">Disminuir</button>
            <button onClick={() => setContador(0)} className="border font-mono  cursor-pointer px-1 py-2 bg-yellow-600 rounded-2xl mx-2 w-max hover:bg-yellow-800">Reset</button>
        </div>
    );
}