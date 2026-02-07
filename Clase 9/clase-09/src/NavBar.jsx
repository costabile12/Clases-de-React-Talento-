import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "./AuthContext"

export const NavBar = () => {
    const {token, logout} = useAuth();
    const navigate = useNavigate();
    
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if(!token) return null; //Ocultar navBar si no está logueado

    return(
        <nav>
            <div className="container-fluid">
                <Link className="navbar-brand" to="/dashboard">
                    los Girasoles
                </Link>

            <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                    panel
                </Link>
                </li>
                <li className="nav-item">
                <button className="btn btn-outline-light ms-2" onClick={handleLogout}>
                    Cerrar sesión
                </button>
                </li>
            </ul>
            </div>
        </div>
        </nav>
    );

};