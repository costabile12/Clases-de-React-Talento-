import React from "react";
import { TarjetaProyecto } from "./TarjetaProyecto";

export const EquipoTalentoLab = ({miembros}) => {

    return(
        
        <ul className="list-none  grid grid-cols-1 gap-4 justify-items-center mt-14 lg:grid-cols-2 md:grid-cols-1  md:gap-8 xl:grid-cols-3">
                {miembros.map((miembro,index) => (
                    <li className="w-max" key={index}>
                        <TarjetaProyecto 
                        name={miembro.name}
                        image={miembro.img}
                        rol={miembro.rol}/>
                    </li>
                ))}
        </ul>
        
    );
};