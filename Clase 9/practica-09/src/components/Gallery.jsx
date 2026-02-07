import { useEffect, useState } from "react"
import { Tarjeta } from "./Tarjeta";

export const Gallery = ({category}) => {

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{

        const fetchProductos = async () => {
            let url = "https://fakestoreapi.com/products";

            if(category){
                url = `https://fakestoreapi.com/products/category/${category}`;
            }

            try {
                
                const res = await fetch(url);

                if(!res.ok){
                    if(res.status === 404){
                        throw new Error("No se encontraron los productos (404)")
                    }else {
                        throw new Error(`Error HTTP: ${res.status}`)
                    }
                    
                }

                const data = await res.json();
                setProductos(data || []); 

            } catch (err) {
                setError(err.message)
            } finally {
                setCargando(false);
            }

        }

        fetchProductos();

    },[category]);

    if(cargando) return <p>Cargando...</p>
    if(error) return <p>{error}</p>


    return(

        <div className="container mx-auto my-14 px-4 ">
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 place-items-center">

                {productos.map((producto)=>(
                    <Tarjeta key={producto.id} producto={producto}/>
                ))}

            </section>
        </div>

    )
}