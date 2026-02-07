import { useParams } from "react-router-dom"

export const ProductoDetalle = () => {
    const {id} = useParams();

    return(
        <div>
            <h1>Detalle Producto</h1>
            <p>Este es el detalle del producto con ID: {id}</p>
            
        </div>
    )
}