import { useEffect, useState } from "react";
import {Alert, Form, Row, Col, Button} from 'react-bootstrap'

export const ProductoForm = ({onSubmit, productoAeditar, onCancel}) => {
    
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [errores, setErrores] = useState([]);

    useEffect(()=>{
        if (productoAeditar) {
            setNombre(productoAeditar.nombre);
            setPrecio(productoAeditar.precio);
            setErrores([]);
        } else {
            setNombre('');
            setPrecio('');
            setErrores([]);
        }


    },[productoAeditar]);

    const validar = () => {
        const erroresValidacion = [];
        if (!nombre.trim()) {
            erroresValidacion.push("El nombre no puede estar vacío");
        }
            
        if (precio === '' || isNaN(precio) || Number(precio) <= 0) {
            erroresValidacion.push("El precio debe ser un número mayor a 0");
        }

        setErrores(erroresValidacion);

        return erroresValidacion.length === 0;
    }

    const handleSubmit = e => {
        e.preventDefault();
        if (!validar()) return 

        const producto = {
            nombre: nombre.trim(),
            precio: Number(precio),
        };

        if (productoAeditar) {
            producto.id = productoAeditar.id;
        }

        onSubmit(producto);

        if(!productoAeditar) {
            setNombre('');
            setPrecio('');
        }
    }

    
    return(
        <Form onSubmit={handleSubmit}>
            
            {errores.length > 0 && (
                <Alert variant="danger">
                    <ul>
                        {errores.map((err,idx)=>{
                            <li key={idx}>{err}</li>
                        })}
                    </ul>
                </Alert>
            )}

            <Form.Group as={Row} className="mb-3" controlId="nombre">
                <Form.Label column sm={2}>
                    Nombre
                </Form.Label>
                <Col>
                    <Form.Control 
                    type="text"
                    placeholder="Nombre del producto"
                    value={nombre}
                    onChange={(e)=>setNombre(e.target.value)}
                    />
                </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3" controlId="precio">
                <Form.Label column sm={2}>
                    Precio
                </Form.Label>
                <Col>
                    <Form.Control 
                    type="number"
                    placeholder="Precio"
                    value={precio}
                    onChange={(e)=>setPrecio(e.target.value)}
                    min="0"
                    step="0.01"
                    />
                </Col>

                <Button variant="primary" type="submit" className="me-2">
                    {productoAeditar ? "Actualizar":"Agregar"}
                </Button>
                {productoAeditar && (
                    <Button variant="secondary" onClick={onCancel}>
                        Cancelar
                    </Button>
                )}
            </Form.Group>
        </Form>
    );
}