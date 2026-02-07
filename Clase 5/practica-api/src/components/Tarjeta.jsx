import {Card} from "react-bootstrap"

import "./styles.css"

export const Tarjeta = ({personaje}) => {
    return(
        <Card  className="bg-primary w-100 mb-4 border">
            <Card.Img variant="top" src={personaje.image} className="bg-danger bg-gradient tamañoImagen rounded-0 " />
            <Card.Body>
                <Card.Title className="text-center">{personaje.name}</Card.Title>
                <Card.Text className="bg-warning bg-gradient rounded-3 p-2 fw-bold">
                    <p>Ki: {personaje.ki}</p>
                    <p>Max-ki: {personaje.maxKi}</p>
                    <p>
                        <span>{personaje.race} - {personaje.gender}</span>
                    </p>
                </Card.Text>
                
            </Card.Body>
        </Card>
    );
}