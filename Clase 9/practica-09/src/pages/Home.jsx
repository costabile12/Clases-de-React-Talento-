import { Gallery } from "../components/Gallery";

export const Home = () => {
    return(
        <section className="container mx-auto px-4">
            <h1 className="text-4xl mx-20">Todos los productos</h1>
            <Gallery />
        </section>
        
    );
}