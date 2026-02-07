import React from "react";
import { useRef } from "react";


export const FormularioNoControlado = () => {

    const selectRef = useRef(null);
    const checkboxRef = useRef(null);
    const inputRef = useRef(null);

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Input value:", inputRef.current.value);
        console.log("Select value:", selectRef.current.value);
        console.log("Checkbox value:", checkboxRef.current.checked);
        
    }

    return(
        <>
            <h1>Formulario No Controlado</h1>

            <form onSubmit={handleSubmit}>
                <label>
                    <p>Name</p>
                    <input ref={inputRef} type="text" />
                </label>

                <label>
                    <p>Favoritos color: </p>
                    <select ref={selectRef}>
                        <option value="red">Red</option>
                        <option value="green">Green</option>
                        <option value="blue">Blue</option>
                    </select>
                </label>

                <label>
                    <p>Do you like React?</p>
                    <input type="checkbox" ref={checkboxRef} />
                </label>

                <button type="submit">Submit</button>
            </form>

        </>
    );
};