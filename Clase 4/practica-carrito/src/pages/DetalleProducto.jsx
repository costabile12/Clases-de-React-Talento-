import {useParams} from "react";
import { Container } from "react-bootstrap";
import { useContext } from "react";
import { ProductosContext } from "../context/ProductosContext";

export const DetalleProducto = () => {
    
    const {id} = useParams();
    
    const {products} = useContext(ProductosContext);

    let producto = products.filter((p) => p.id === id);


    return(
        <Container>
            <h1>Title: {producto.title}</h1>
        </Container>
    )
}