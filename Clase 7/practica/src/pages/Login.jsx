import { Container,Card, Form, Button, Row, Col } from "react-bootstrap"
import { useNavigate } from "react-router-dom";
export const Login = () => {

    const navigate = useNavigate();

    const handleLogin = () => {
        localStorage.setItem("auth",true);
        navigate("/perfil/user123")
    };


    return(

    <Container className="mt-5">
        <h1>
            Login
        </h1>
        
        <Row >
            <Col >
                <Card>
                    <Card.Title className="text-center my-3">Iniciar Sesión</Card.Title>
                    <Card.Body>
                        <Form>
                            <Form.Group className="mb-3">
                            <Form.Label>Correo</Form.Label>
                            <Form.Control type="email" placeholder="Esciba su correo" required />
                                <Form.Control.Feedback>OK</Form.Control.Feedback>
                                <Form.Control.Feedback type="invalid">  
                                    Escriba su correo.
                                </Form.Control.Feedback>
                            </Form.Group>
                            <Form.Group className="mb-3">
                            <Form.Label>Contraseña</Form.Label>
                            <Form.Control type="password" placeholder="Esciba su contraseña" required />
                                <Form.Control.Feedback>OK</Form.Control.Feedback>
                                <Form.Control.Feedback type="invalid">  
                                    Escriba su contraseña.
                                </Form.Control.Feedback>
                            </Form.Group>

                            <div className="d-flex justify-content-center">
                                <Button variant="dark" className="btn-lg px-5" onClick={handleLogin}>Entrar</Button>
                            </div>

                        </Form>
                    </Card.Body>

                </Card>
            </Col>
        </Row>

    </Container>    



    )
}