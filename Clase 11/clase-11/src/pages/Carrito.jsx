import { Container, Table } from "react-bootstrap"
import { useContext } from "react"
import { CartContext } from "../context/CartContext";
export const Carrito = () => {

    const { carrito } = useContext(CartContext);
    const {eliminarDelCarrito} = useContext(CartContext);
    const total = carrito.reduce((acc, item) => acc + Number(item.price) * item.cantidad, 0);
    
    return (
        <Container>
            <h3>Carrito de compras</h3>
            <Table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Precio unitario</th>
                        <th>Cantidad</th>
                        <th>Total</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {carrito.map((item)=>{
                        <tr key={item.id}>
                            <td>{item.title}</td>
                            <td>${Number(item.price).toFixed(2)}</td>
                            <td>{item.cantidad}</td>
                            <td>${(Number(item.price) * item.cantidad).toFixed(2)}</td>
                            <td>
                                <Button
                                variant="danger"
                                size="sm"
                                onClick={() => eliminarDelCarrito(item.id)}
                                >
                                Eliminar
                                </Button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </Table>
            <h5 className="text-end">Total a pagar: ${total.toFixed(2)}</h5>
        </Container>
    )
}