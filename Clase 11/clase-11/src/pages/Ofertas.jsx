import { ProductList } from "../components/ProductList"

export const Ofertas = () => {
    return(
        <div className="container">
        <h1>Ofertas</h1>
        <ProductList category="men's clothing" />
        </div>
    )
}