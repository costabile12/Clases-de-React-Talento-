import {Navigate} from "react-router-dom"

export const RutaProtegida = ({ children}) =>{

    const auth = localStorage.getItem("auth") === "true";
    
    return auth ? children: <Navigate to="/login" replace />
}