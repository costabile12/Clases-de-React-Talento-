import React from "react";

import { Container, Navbar, Nav } from "react-bootstrap";


export const Navegation = () => {
    return(
        <Navbar bg="light" expand="lg" className="mb-4 text-black">
            <Container>
                <Navbar.Brand>Titulo/Logo</Navbar.Brand>
                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end ">
                    <Nav className="my-auto ms-auto">
                        <Nav.Link href="#">Home</Nav.Link>
                        <Nav.Link href="#">Shop</Nav.Link>
                        <Nav.Link href="#">About</Nav.Link>
                        <Nav.Link href="#">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>


            </Container>
        
        </Navbar>
    );
};