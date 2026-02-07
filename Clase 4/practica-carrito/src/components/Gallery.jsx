
import { Container, Row, Col } from "react-bootstrap";
import {Tarjeta} from "./Tarjeta"


export const Gallery = ({productos}) => {

    

    return(
        <Container>
            <Row className="g-4">
                <h2>Todos los productos</h2>

                {productos.map((product,index)=>(
                    <Col key={index} xs={12} sm={6} md={4} lg={3}>
                        <Tarjeta producto={product} />
                    </Col>
                ))}

            </Row>
        </Container>
    );
};