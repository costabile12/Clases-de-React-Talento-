import {Navbar, Container, Nav, Button} from 'react-bootstrap'
import {Link, useNavigate} from 'react-router-dom'


export const Header = () => {

    const navigate = useNavigate();
    const isAuth = localStorage.getItem("auth") === "true"

    const cerrarSesion = () => {
        localStorage.removeItem("auth"); //Elimino el item del localStorage 
        navigate("/login") //Redirijo al usuario al login
    }
    return (
        <Navbar bg='dark' variant='dark' expand="lg" >
            <Container>
                <Navbar.Brand as={Link} to="/">
                    Compumundo hipermegared
                </Navbar.Brand>
                <Navbar.Collapse>
                <Nav>
                    <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                    <Nav.Link as={Link} to="/productos">Productos</Nav.Link>

                    {/* Enclaces que solo se muestran si el usuario esta autenticado */}
                    {isAuth && (
                        <>
                            <Nav.Link as={Link} to="/perfil/usuario123">Perfil</Nav.Link>
                            <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                        </>
                    )}
                </Nav>

                <Nav>
                    {/* Mostrar botón de login o logout según autenticación */}
                    {!isAuth ? (
                    <Nav.Link as={Link} to="/login">Login</Nav.Link>
                    ) : (
                    <Button variant="outline-light" onClick={cerrarSesion}>Cerrar sesión</Button>
                    )}
                </Nav>
                   

                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}