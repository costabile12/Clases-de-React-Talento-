import React from "react";  
import { Card, Button } from "react-bootstrap";
import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";


export const Tarjeta = ({producto}) => {

    const {addToCart} = useContext(CarritoContext);




    return(
        <Card className="min-w-fit shadow h-100">
            <Card.Img variant="top" src={producto.imagen} alt={producto.nombre} loading="lazy"  />
            <Card.Body className="d-flex flex-column justify-content-between"> 
                <div> 
                    <Card.Title>
                        {producto.nombre}
                    </Card.Title>
                    <Card.Subtitle className="mb-2 fw-light lh-1">
                        {producto.descripcion}
                    </Card.Subtitle>
                    <Card.Text className="fs-3 fw-bold mb-2">
                        ${producto.precio}
                    </Card.Text>
                </div>
                <div className="d-flex justify-content-center">
                    <Button variant="secondary"  className="w-75" onClick={()=>addToCart(producto)} >Add to cart</Button>

                    
                </div>
            </Card.Body>
        </Card>
    );
}