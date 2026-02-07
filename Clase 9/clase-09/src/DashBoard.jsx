import { useAuth } from "./AuthContext"
import {useNavigate} from "react-router-dom"


export const DashBoard = () => {

    const {logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); //limpia el token y el local storage
        navigate("/login"); //Redirige al login
    }


    return(
        <div className="container mt-5">
            <h2>Dashboard</h2>
            <p>Estás dentro de una ruta protegida</p>
            <button className="btn btn-danger" onClick={handleLogout}>
                Cerrar sesión
            </button>
        </div>
    );

};