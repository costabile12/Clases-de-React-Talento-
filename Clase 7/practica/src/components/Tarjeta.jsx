import { Card, Button } from "react-bootstrap";
import {Link} from "react-router-dom"
export const Tarjeta = ({producto}) => {
    return(
        <Card className="shadow h-100 d-flex flex-column">
            <Card.Img variant="top" src={producto.image} width={300} height={300}/>
            <Card.Body className="d-flex flex-column justify-content-between flex-grow-1">
                <Card.Title>{producto.title}</Card.Title>
                <Card.Text>
                ${producto.price}
                </Card.Text>
                <Link to={`/productos/:${producto.id}`}>
                    <Button variant="primary">Go somewhere</Button>
                </Link>
                
            </Card.Body>
        </Card>
    );  
}