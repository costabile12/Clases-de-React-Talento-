import {Container, Row, Col, Spinner} from "react-bootstrap"
import { useState, useEffect } from "react"
import { Tarjeta } from "./Tarjeta"


export const Gallery = () => {

    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true)

    useEffect(()=>{
        fetch("https://68dc1a307cd1948060a97936.mockapi.io/cap5/usuarios")
        .then((res) => res.json())
        .then((data) => setUsuarios(data || []))
        .catch((error) => console.error("Ocurrio un error:", error))
        .finally(() => setCargando(false));
    },[]);

    
    if (cargando) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
        <Spinner animation="border" />
      </div>
    );
  }

    return(
        <Container>
            <Row>
                {usuarios.length > 0 ? (
                usuarios.map((user) =>
                    user ? ( // 👈 proteccion extra por si hay undefined
                    <Col key={user.id || Math.random()}>
                        <Tarjeta usuario={user} />
                    </Col>
                    ) : null
                )
                ) : (
                <p>No hay usuarios disponibles</p>
                )}
            </Row>
        </Container>
    )
}