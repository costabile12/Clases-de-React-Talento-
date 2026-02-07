import { Link } from "react-router-dom";

export const Tarjeta = ({producto}) =>{
    return(
        <div className="w-full h-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col justify-between  ">
            <Link href={`/producto/:${producto.id}`}>
                <img 
                className="p-8 rounded-t-lg w-full h-96" 
                src={producto.image} 
                alt={producto.title}
                loading="lazy" />
            </Link>
            <div className="px-5 pb-5 flex flex-col justify-between grow gap-1">
                <Link to={`/producto/:${producto.id}`}>
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 ">
                        {producto.title}
                    </h5>
                </Link>

                
                <span className="text-3xl font-bold text-gray-900 text-left">
                    ${producto.price}
                </span>
                <button className="text-white bg-gray-400 hover:bg-gray-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer">+Info</button>
                <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer">Add to cart</button>
                
            </div>
        </div>
    );
};