import { useContext, useEffect, useState } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import { ProductCard } from "./ProductCard";
import { CartContext } from "../context/CartContext";

export const ProductList = ({category = null}) => {
    
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [barraDeBusqueda, setBarraDeBusqueda] = useState('');
    const { agregarAlCarrito } = useContext(CartContext);


    useEffect(()=>{
        let url = 'https://68489b9bec44b9f349416b0e.mockapi.io/api/productos';
        if(category){
            url = `https://fakestoreapi.com/products/category/${category}`;
        }
        fetch (url)
        .then((res) => res.json())
        .then((data)=> {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error('Error fetching data:', error);
            setLoading(false);
        })
    },[category]);

    // Productos filtrados por titulo o descripcion 
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(barraDeBusqueda.toLowerCase()) || 
        product.description.toLowerCase().includes(barraDeBusqueda.toLowerCase())
    );


    if(loading) return <p>Loading...</p>
    
    return(
        <>
            <Form.Control 
            type="text"
            placeholder="Buscar Productos"
            className="mb-4"
            value={barraDeBusqueda}
            onChange={(e)=>setBarraDeBusqueda(e.target.value)}
            />

            <Row>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <Col md={4} key={product.id} className="mb-4">
                            <ProductCard 
                            product={product} 
                            agregarAlCarrito={agregarAlCarrito} />
                        </Col>
                    ))
                ):(
                    <div>No hay productos en este rango de precios.</div>
                )}

            </Row>
        </>

    );
}