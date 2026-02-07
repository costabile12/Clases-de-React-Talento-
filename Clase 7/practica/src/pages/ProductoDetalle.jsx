import { useParams } from "react-router-dom"

export const ProductoDetalle = () => {
    
    const {id} = useParams()

 

    
    return(
        <div>
            <h1>Detalle de producto</h1>
            <p>Este es el detalle del producto de ID: {id}</p>
        </div>
    )
}