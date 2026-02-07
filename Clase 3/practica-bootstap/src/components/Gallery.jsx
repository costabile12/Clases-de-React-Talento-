import React from "react";
import { Col, Container } from "react-bootstrap";

export const Gallery = () => {

    const imagenes = [
        "https://picsum.photos/400/200?1",
        "https://picsum.photos/400/200?2",
        "https://picsum.photos/400/200?3",
        "https://picsum.photos/400/200?4",
        "https://picsum.photos/400/200?5",
    
    ];


    return(
        <Container>
            <h2 className="text-center my-4">Galeria de imagenes</h2>
            <Container className="d-flex flex-wrap justify-content-center">
                {imagenes.map((img, index) => (     
                    <Col key={index} md={4} xs={12} sm={8} lg={3} className="mb-4 px-2 text-center" > 
                        <img src={img} alt={`Imagen ${index + 1}`} className="img-fluid rounded" />
                    </Col>
                ))}
            </Container>

        </Container>
    );
}