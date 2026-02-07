import React, { useState, useContext } from "react";
import { Offcanvas, Button } from "react-bootstrap";
import { ItemCarrito } from "./ItemCarrito";
import { CarritoContext } from "../context/CarritoContext";

export const Carrito = () => {

    const {carrito, handleClean} = useContext(CarritoContext);


    //Precio Total
    const total = carrito.reduce((acc, producto) => {
        return acc + producto.precio * (producto.cantidad || 1);
    }, 0)

    // array.reduce((acumulador, elementoActual) => {
    // // lógica
    // return nuevoAcumulador;
    // }, valorInicial

    const [show, setShow] = useState(false);

    const handleShow = () =>{
        setShow(true);
    }

    const handleClose = () => {
        setShow(false)
    }

    //cantidad de productos en el carrito
    let cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    

    

    return( 
        <>
            <Button variant="primary"  onClick={handleShow}>
                Cart {carrito.length > 0 && (
                    <span>{cantidadTotal}</span>
                )}
            </Button>

            <Offcanvas show={show} onHide={handleClose} placement="end" >
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>
                        Carrito
                    </Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>

                    {carrito.length === 0 && (
                        <p className="text-center text-muted p-3">
                            Carrito Vacío
                        </p>
                    )}  

                    <ul className="list-unstyled">
                        
                        {carrito.map((item)=>(
                            <li key={item.id}>
                                <ItemCarrito producto={item}  />
                            </li>
                        ))}
                    </ul>

                    <Button className="btn btn-danger w-100" onClick={handleClean}>
                        Clean
                    </Button>


                    {carrito.length > 0 && (
                    <div className="mt-3 fw-bold d-flex justify-content-between">
                        <span>Total:</span>
                        <span>${total}</span>
                    </div>
                    )}

                </Offcanvas.Body>
            </Offcanvas>
        
        
        </>

    );
};