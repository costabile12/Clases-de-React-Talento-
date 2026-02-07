import { useEffect, useState } from "react"
import { Tarjeta } from "./Tarjeta";
import { Container, Row, Col } from "react-bootstrap";

export const Gallery = ({categoria}) => {
    
    const [productos,setProductos] = useState([]);
    const [cargando,setCargando] = useState(true);
    
    useEffect(()=>{
        const fetchProductos = async () => {
            let url = "https://fakestoreapi.com/products";
            if(categoria){
                url = `https://fakestoreapi.com/products/category/${categoria}`
            }

            try {
                const res = await fetch(url);
                const data = await res.json();
                setProductos(data || [])
            } catch (error) {
                console.log(error)
            } finally{
                setCargando(false)
            }


            
        } 

        fetchProductos();
    },[categoria]);

    if(cargando) return <p>Cargando...</p>
    

    return(
        <Container className="my-5">
            <Row className="g-4">
                {productos.map((p) => (
                    <Col key={p.id} xs={12} md={6} ls={3} xl={3}>

                        <Tarjeta producto={p}/>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}