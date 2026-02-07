import React, { useEffect, useState } from "react"
import {Table,Button,Form,Modal} from "react-bootstrap"


const API = 'https://68489b9bec44b9f349416b0e.mockapi.io/api/productos';

export const CrudProductos = () => {

    const [products,setProducts] = useState([]);
    const [ show, setShow ] = useState(false);
    const [ form, setForm ] = useState({
        title:"",
        description:"",
        price:"",
        stock:"",
        image:""
    });
    const [editID, setEditID] = useState(null);

    //obtengo los productos.
    const getProducts = async () => {
        const res = await fetch(API);
        const data = await res.json();
        setProducts(data);
    };

     // cierro el modal
    const handleClose = () => {
        setShow(false);
        setEditID(null);
        setForm({
        title:"",
        description:"",
        price:"",
        stock:"",
        image:""
    });
    };

    //Abrir modal 
    const handleShow = (producto) => {
        setShow(true);
        if(producto) {
            setForm({
                ...producto,
                price: Number(producto.price),
                stock: Number(producto.stock)
            });
            setEditID(producto.id)
        }
    };

// 🔹 Crear o editar producto
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            ...form,
            price: Number(form.price),
            stock: Number(form.stock)
        };

        const method = editID ? 'PUT':'POST';
        const url = editID ? `${API}/${editID}`: API;

        await fetch(url, {
            method,
            headers:{'Content-Type': 'application/json'},
            body: JSON.stringify(productData)
        });
        handleClose();
        getProducts();
    };

    const eliminarProducto = async (id) => {
        if(window.confirm('¿Seguro que quieres eliminar este producto?')) {
            await fetch(`${API}/${id}`, { method: 'DELETE' });
            getProducts();
        }
    };

    useEffect(()=> {
        getProducts();
    },[])

    return(
        <div className="container mt-4">
            <h2>CRUD de productos </h2>
            <Button className="mb-3" onClick={()=>handleShow()}>Agregar producto</Button>
            <Table>
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Imagen</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((prod) => (
                        <tr key={prod.id}>
                            <td>{prod.title}</td>
                            <td>{prod.description}</td>
                            <td>${Number(prod.price).toFixed(2)}</td>
                            <td>{prod.stock}</td>
                            <td>
                                {prod.image?.startsWith('http') ? (
                                <img src={prod.image} alt={prod.title} width={50} />
                                ) : (
                                <span>{prod.image}</span>
                                )}
                            </td>
                            <td>
                                <Button size="sm" onClick={() => handleShow(prod)}>Editar</Button>{' '}
                                <Button size="sm" variant="danger" onClick={() => eliminarProducto(prod.id)}>Eliminar</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={show} onHide={handleClose} >
                <Modal.Header closeButton>
                    <Modal.Title>
                        {editID ? 'Editar':'Agregar'} Producto
                    </Modal.Title>
                
                </Modal.Header>
                <Modal.Body>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-2">
                                <Form.Label>Título</Form.Label>
                                <Form.Control
                                value={form.title}
                                onChange={(e) => setForm({...form, title:e.target.value})}
                                required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Descripción</Form.Label>
                                <Form.Control
                                value={form.description}
                                onChange={(e) => setForm({...form, description:e.target.value})}
                                required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Precio</Form.Label>
                                <Form.Control
                                type="number"
                                value={form.price}
                                onChange={(e) => setForm({...form, price:Number(e.target.value)})}
                                required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Precio</Form.Label>
                                <Form.Control
                                type="number"
                                value={form.stock}
                                onChange={(e) => setForm({...form, stock:Number(e.target.value)})}
                                required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Imagen (URL)</Form.Label>
                                <Form.Control
                                    value={form.image}
                                    onChange={e => setForm({ ...form, image: e.target.value })}
                                    required
                                />
                            </Form.Group>
                            <Button type="submit" className="mt-2">Guardar</Button>
                        </Form>
                        
                    </Modal.Body>

            </Modal>
        </div>
    )
}