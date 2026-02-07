import { useState } from "react"
import { Container, Row, Col, Form, Button } from "react-bootstrap"


export const Admin = ({onAgregar}) => {

    const [product, setProduct] = useState({
        name:"",
        description:"",
        price:"",
    })
    const [errores, setErrores] = useState({});

    const validarFormulario = () => {
        const nuevosErrores = {};
        if (!product.name.trim()) {
            nuevosErrores.name = "El nombre es obligatorio."
        }
        const priceValue = Number(product.price);
        if (priceValue <= 0 || product.price.toString().trim() === "") {
            nuevosErrores.price = "El precio debe ser mayor a 0"
        }

        if (!product.description.trim() || product.description.length < 10) {
            nuevosErrores.description = "La descripcion debe tener al menos 10 caracteres"
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0; // Toma el objeto nuevosErrores -> devuelve un array que contiene solo los nombres de las claves de ese objeto  {name:"El nombre es obligatorio", description:"asda", price:"asdasdas"} -> .length  calcula la longitud del array -> se compara la longitud si es ingual que 0 devolviendo un booleano  

    }

    const handleSubmit = (e) => {
        e.preventDefault(); // Siempre prevenimos el envío por defecto
        e.stopPropagation();

        

        if (validarFormulario()) {
            onAgregar(product); // Llamada a la función agregar producto
            setProduct({ name: "", description: "", price: "" }); // Limpia el formulario
            setErrores({});
        }
    };


    const handleChange = (e) => {
        const {name, value} = e.target;
        setProduct({...product, [name]:value})
    }

    return (
    <Container>
        <h1>Admin</h1>

        <Form noValidate onSubmit={handleSubmit}>
            <Row className="mb-3">
                <Form.Group as={Col}>
                    <Form.Label>
                        Product name:
                    </Form.Label>
                    <Form.Control
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={handleChange} 
                    placeholder="Escribe en nombre del producto" 
                    isInvalid={!!errores.name}
                    />
                    
                    <Form.Control.Feedback type="invalid">{errores.name}</Form.Control.Feedback>
                </Form.Group>
            </Row>
            <Row className="mb-3">
                <Form.Group as={Col}>
                    <Form.Label>
                        Description:
                    </Form.Label>
                    <Form.Control
                    as="textarea"
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    min={0}
                    placeholder="Escribe una descripción breve del producto"  
                    isInvalid={!!errores.description}
                    />
                    
                    <Form.Control.Feedback type="invalid">{errores.description}</Form.Control.Feedback>
                </Form.Group>
            </Row>
            <Row className="mb-3">
                <Form.Group as={Col}>
                    <Form.Label>
                        Price:
                    </Form.Label>
                    <Form.Control
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    placeholder="Introduce el precio del producto"
                    isInvalid={!!errores.price}
                    />
                    
                    <Form.Control.Feedback type="invalid">{errores.price}</Form.Control.Feedback>
                </Form.Group>
            </Row>
            <Button type="submit" variant="secondary">Agregar producto</Button>
        </Form>
        

    </Container> 
        



    )
}