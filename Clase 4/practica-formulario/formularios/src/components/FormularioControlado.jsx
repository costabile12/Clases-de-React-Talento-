import { useState } from "react"

export const FormularioControlado = () => {

    const [name,setName] = useState("");
    const [lastName, setLastname] = useState("");
    const [date, setDate] = useState("");
    const [ubication,setUbication] = useState("");
    const [message, setMessage] = useState("");
    const[email, setEmail] = useState("");
    const [color,setColor] = useState("");

    const [inputError, setInputError] = useState(null);




    const handleSubmit = (e) => {

        e.preventDefault();

        if (name.length < 3) {
            setInputError("El nombre debe tener más de 2 letras");
            return
        }
        
        alert("Formulario enviado correctamente")

        setName("");
        setLastname("");
        setDate("");
        setUbication("");
        setMessage("");
        setEmail("");
        setColor("");
    }

    //Manjo de errores para Name
    const handleInputChange = (e) => {
        const value = e.target.value;
        setName(value);

        if (value.length < 3) {
            setInputError("El nombre es corto");
        }
        else if (value.length === 0) {
            setInputError("La casilla esta vacia");
        }
        else(
            setInputError(null)
        )

    }


    return(
        <>  
            <h1> Formulario Controlado con estados</h1>

                <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center border w-100 mx-auto px-0 py-12 my-6 rounded-2xl bg-cyan-300/30 text-gray-800">

                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Nombre</label>
                    <input 
                    type="text"
                    placeholder="Escriba su nombre"
                    value={name}
                    onChange={handleInputChange} 
                    required
                    className="border px-2 py-1 bg-zinc-50 rounded-xl"/>
                    <p className="text-xs text-red-600">{inputError}</p>
                </div>

                <p className="mb-3">{name}</p>

                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Apellido</label>
                    <input 
                    type="text"
                    placeholder="Escriba su apellido"
                    value={lastName}
                    onChange={(e) => setLastname(e.target.value)} 
                    required
                    className="border px-2 py-1 bg-zinc-50 rounded-xl"/>
                </div>

                <p className="mb-3">{lastName}</p>
                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Fecha de Nacimiento</label>
                    <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required 
                    className="border px-2 py-1 bg-zinc-50 rounded-xl"/>
                </div>

                

                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Ubicacion</label>
                    <select value={ubication} onChange={(e) => setUbication(e.target.value)} className="border px-2 py-1 bg-zinc-50 rounded-xl">
                        <option>Select</option>
                        <option value="Buenos Aires">Buenos Aires</option>
                        <option value="Córdoba">Córdoba</option>
                        <option value="Mendoza">Mendoza</option>
                        <option value="Chaco">Chaco</option>
                        <option value="Salta">Salta</option>
                    </select>
                </div>

                <p className="mb-3">Opcion: {ubication}</p>

                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Correo</label>
                    <input 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    pattern="^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$"
                    className="border px-2 py-1 bg-zinc-50 rounded-xl"
                    placeholder="user@mail.com"/>
                </div>

                
                <div className="flex flex-col w-64 mb-4">
                    <label className="mb-1 font-semibold text-lg">Mensaje</label>
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Escriba algo..." className="border px-2 py-1 bg-zinc-50 rounded-xl min-h-28"></textarea>
                </div>


                <div className="mb-4 flex gap-1">
                        <label htmlFor="blue">Blue</label>
                        <input
                        type="checkbox"
                        name="blue"
                        checked={color}
                        onChange={(e) => setColor(e.target.checked)}
                        />

                </div>
                <p className={`${color ? "bg-blue-700 text-white" : ""} mb-4 rounded-2xl px-2 py-1`}>Texto</p>
                

                <button type="submit" className="border px-2 py-1 bg-white rounded-2xl font-bold cursor-pointer hover:bg-gray-200">Enviar</button>
                
            </form>
        </>

    )
}