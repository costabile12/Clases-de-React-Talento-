import { useContext, useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { ProductCard } from "./ProductCard";
import { CartContext } from "../context/CartContext";

export const ProductList = ({category}) => {
    
    const [products, setProducts] = useState();
    const [loading, setLoading] = useState(true);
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
    },[category])
    
    if(loading) return <p>Loading...</p>
    
    return(
        <Row>
            {products.map((product)=>(
                <Col md={4} key={product.id} className="mb-4">
                    <ProductCard product={product} agregarAlCarrito={agregarAlCarrito} />
                </Col>
            ))}
        </Row>
    );
}