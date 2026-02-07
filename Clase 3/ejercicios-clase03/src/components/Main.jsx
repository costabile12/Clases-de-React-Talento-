import React from "react";
import { EquipoTalentoLab } from "./EquipoTalentoLab";
import { Form } from "./Form";
import { Carrito } from "./Carrito";

export const Main = ({miembros}) => {
    return (
        <main className="grow mx-30 ">
            <EquipoTalentoLab miembros={miembros} />
            <Form />
            <Carrito />
        </main>
    );
};