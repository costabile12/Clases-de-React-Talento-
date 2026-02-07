import {Navbar,Nav, Container, Button} from 'react-bootstrap';
import {Link} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const Header = () => {
    const { carrito } = useContext(CartContext);
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    return(
        <Navbar bg='dark' variant='dark' expand='lg' className='mb-4'>
            <Container>
                <Navbar.Brand as={Link} to='/' className='d-flex align-items-center'>
                    <span>Todo por 2 pesos</span>
                </Navbar.Brand>
                <Nav className="ms-auto align-items-center">
                    <Nav.Link as={Link} to='/' className="me-3">Home</Nav.Link>
                    <Nav.Link as={Link} to='/ofertas' className="me-3">Ofertas</Nav.Link>
                    <Nav.Link as={Link} to='/infaltables' className="me-3">Infaltables</Nav.Link>
                </Nav>

                <div className='d-flex alig-items-center'>
                    <Button variant="outline-light" as={Link} to="/administracion" className="me-2">Administración</Button>
                    <Link to='/carrito' className='text-white position-relative'>
                        <FontAwesomeIcon icon={faShoppingCart} size="lg" />
                        {totalItems > 0 && (
                            <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                            {totalItems}
                            </Badge>
                        )}
                    </Link>
                </div>
            </Container>
        </Navbar>
    );
}