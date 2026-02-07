import { Carrusel } from "../components/Carrusel";
import { Boton } from "../components/Boton";
import React from "react";

export const Home = () => {

    const tema = "light"; // o "dark "
    const textoBoton = tema === "light" ? "Cambiar a Dark Mode" : "Cambiar a Light Mode";
    const cambiatema = () => {
        const home = document.querySelector('.home');
        if(tema === "light"){
            home.classList.remove('light');
            home.classList.add('dark');
        } else {
            home.classList.remove('dark');
            home.classList.add('light');
        }
    }   

    return(
        <div className="max-w-screen-xl mx-auto p-4 min-h-screen home">
            <h1 className="font-bold text-5xl text-center">Home</h1>
            <Carrusel />
            <Boton
                texto={textoBoton}
                onClick={cambiatema}
            />
        </div>
    );
}