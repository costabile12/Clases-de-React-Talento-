import { Button } from "react-bootstrap";
import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export const ItemCarrito = ({producto}) => {

    const {handleDecrease, handleIncrease, handleRemove} = useContext(CarritoContext);


    return(
        <section className="d-flex justify-content-between align-items-center mb-3 p-2 border rounded-3">

        <div className="d-flex align-items-center gap-3">
            <img src={producto.imagen} alt={producto.nombre} width={60} height={60} className="rounded-4" />
            <div className="d-flex flex-column">
            <span className="fw-semibold">{producto.nombre}</span>
            <span className="text-muted">${producto.precio}</span>
            </div>
        </div>

        <div className="d-flex align-items-center gap-2">
            <button className="btn btn-secondary" onClick={() => handleDecrease(producto.id)}>-</button>
            <span>{producto.cantidad}</span>
            <button className="btn btn-secondary" onClick={() => handleIncrease(producto.id)}>+</button>

            <button className="btn btn-danger ms-2" onClick={() => handleRemove(producto.id)}>
            X
            </button>
        </div>
        </section>
    );
}