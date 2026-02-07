import { useState, useEffect } from "react"
import axios from "axios"
import {Container, Row, Col} from "react-bootstrap"
import { Tarjeta } from "./Tarjeta"


export const Dbz = () => {
    
    const [personajes, setPersonajes] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const getPersonajes = async () => {
            try {
                const res = await axios.get("https://dragonball-api.com/api/characters");

                
                setPersonajes(res.data.items || res.data);
            } catch (error) {
                console.error("Error al cargar personajes:", error);
            } finally {
                setCargando(false);
            }
        }

        getPersonajes();

    }, []);


    if(cargando) return (<p>Crgando personajes...</p>)

    return(
        <Container className="my-4"> 

            <Row>
                {personajes.map((personaje) => (
                    <Col key={personaje.id} xs={12} sm={6} md={4} lg={4}>
                        <Tarjeta personaje={personaje} />
                    </Col>
                ))}

            </Row>

        </Container>
    )
}