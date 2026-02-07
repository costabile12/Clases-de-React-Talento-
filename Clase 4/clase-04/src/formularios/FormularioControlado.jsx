import React, {useState} from "react";


export const FormularioControlado = () => {

    const [nombre, setNombre] = useState("");
    const [provincia, setProvincia] = useState("");
    const [fecha, setFecha] = useState("");

    const handleSubmit = event => {
        event.preventDefault();

        alert("Datos enviadors correctamente");
    
        setNombre("");
        setProvincia("");
        setFecha("");
    };

    return(
        <div>
            <form onSubmit={handleSubmit}>

                {/* nombre */}
                <div>
                    <label htmlFor="name">Nombre:{""}</label>
                    <input 
                    type="text"
                    name="name" 
                    id="name"

                    value={nombre} //  Indica que el valor actual del campo de entrada está vinculado a la variable de estado nombre. Esto crea un "componente controlado", lo que significa que React gestiona su valor y lo mantiene sincronizado.

                    onChange={(e)=>setNombre(e.target.value)} //Este es un manejador de eventos. Se activa cada vez que el valor del campo cambia (por ejemplo, al escribir una letra). La función flecha (e) => setNombre(e.target.value) toma el evento e, obtiene el nuevo valor del campo (e.target.value), y llama a la función setNombre. Esta función setNombre (probablemente de un useState) actualiza el estado name, lo que a su vez causa que el componente se renderice de nuevo con el nuevo valor. 

                    placeholder="Escriba su nombre"

                    required/>
                </div>

                {/* Provincia */}
                <div>
                    <label htmlFor="provincia">Provincia:{""}</label>
                    <select
                     name="provincia" 
                     id="provincia"
                     value={provincia}
                     onChange={(e)=>setProvincia(e.target.value)}
                     required
                     >
                        <option value="">Select</option>
                        <option value="Buenos Aires">Buenos Aires</option>
                        <option value="Córdoba">Córdoba</option>
                        <option value="Santa Fe">Santa Fe</option>
                        <option value="Mendoza">Mendoza</option>
                        
                    </select>
                </div>
                
                {/*Fecha de nacimiento*/}
                <div>
                    <label htmlFor="fecha">Fecha de nacimiento: {""}</label>
                    <input
                    name="fecha"
                    id="fecha"
                    type="date"
                    value={fecha}
                    onChange={(e)=>setFecha(e.target.value)}
                    required />
                </div>

                <button type="submit">Enviar</button>
            </form>
        </div>
    );
};