import { Children } from "react-bootstrap"
import { Navigate } from "react-router-dom" 

export const RutasProtegidas = ({children}) => {

    // Si el usuario esta autenticado, renderizo los children si no, lo redirijo al login  
    const auth = localStorage.getItem("auth") === "true"
    return auth ? children : <Navigate to="/login" />
}