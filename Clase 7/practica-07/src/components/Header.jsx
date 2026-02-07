import { Navbar, Nav, Container , Button} from 'react-bootstrap'
import { Link } from "react-router-dom"
import { useAuthContext } from '../context/AuthContext'

export const Header = () => {

    const {token} = useAuthContext;

    return (
        <header>
            <Navbar bg='dark' variant='dark' expand="lg">
                <Container>
                    <Navbar.Brand as={Link} to="/">Practica 7</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
                             <Nav.Link as={Link} to="/carrito">Carrito</Nav.Link>

                            {/* Solo mostrar Admin si el usuario está logueado */}
                            {token && (
                                <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                            )}
                            {token ? (
                                <Button variant="outline-light" size="sm" onClick={() => setAuth(false)}>
                                    Cerrar sesión
                                </Button>
                            ) : (
                                <Button as={Link} to="/login" variant="outline-light" size="sm">
                                    Login
                                </Button>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    )
}