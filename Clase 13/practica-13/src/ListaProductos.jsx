import styled from "styled-components" 
import {ToastContainer, toast} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const handleAddToCart = () => {
    toast.success("Producto agregado al carrito ")
}


const BotonCompra = styled.button`
    background-color: #ff5733;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius:5px;
    cursor: pointer;
    &:hover{
        background-color: #c70039;
    } 
`;


export const ListaProductos = () => {


    return(
        <>
        <div className="container">
            <div className="row">
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card">
                        <img src="https://picsum.photos/200/300?random=1" alt="Producto" className="card-img-top img-fluid" />
                        <div className="card-body">
                            <h5 className="card-title">Producto 1</h5>
                            <p className="card-text">$1000</p>
                            {/* <button className="btn btn-primary w-100">Comprar</button> */}
                            <BotonCompra onClick={handleAddToCart}>Comprar</BotonCompra>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <ToastContainer />
        </>
    );
}