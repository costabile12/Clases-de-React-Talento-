import { useEffect, useState } from "react"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { Link } from "react-router-dom";

export const Productos = () => {

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    
    useEffect(() => {
        const fetchProductos = async () => {
            try {
                const res = await fetch('https://fakestoreapi.com/products');
                const data = await res.json();
                setProductos(data);
                ;
            } catch (error) {
                console.error("Error al cargar los productos:", error);
            } finally {
                setCargando(false);
            }

        }
        fetchProductos();
    },[])

    if(cargando) return <p>Cargando...</p>

    return (
        <div>
            <h1>Productos</h1>

            <Container>
                <Row>
                    {productos.map((producto) => (
                        <Col key={producto.id} xs={12} md={4} lg={3}>
                                <Card style={{ width: '18rem' }}>
                                    <Card.Img variant="top" src={producto.image}/>
                                    <Card.Body>
                                        <Card.Title>{producto.title}</Card.Title>
                                        <Card.Text>
                                        ${producto.price}
                                        </Card.Text>
                                        {/* Link hacia detalle producto */}
                                        <Button variant="dark" as={Link} to={`/productos/:${producto.id}`} className="mt-2">Ver detalle</Button>
                                    </Card.Body>
                                </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    )
}