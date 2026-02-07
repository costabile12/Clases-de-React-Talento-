import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faCaretDown, faCaretUp } from "@fortawesome/free-solid-svg-icons"
import Logo from "../assets/logo.png"
import {Link} from "react-router-dom"
import { useState } from "react"
import { CarritoOffcanvas } from "./Carrito"


export const Header = () => {

    const [toggle,setToggle] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(false);

    return (
        
        <nav className="bg-gray-100 w-screen py-3 fixed top-0 shadow-xl">
            <div className="mx-10 md:mx-25  flex justify-between items-center max-w-full ">
                <Link to="/" className="flex items-center w-100">
                    <img src={Logo} alt="Logo marca"  width={70} height={70}/>
                    <h1 className="font-medium text-2xl ">SHOPLY</h1>
                </Link>

                <button 
                className="ring  ring-gray-500/50 px-3 py-2 rounded-xl cursor-pointer md:hidden active:ring-3"
                onClick={()=>setToggle(!toggle)}>
                    <FontAwesomeIcon icon={faBars} size="lg" style={{color: "#57595c",}} />
                </button>

                <ul className=" hidden md:flex justify-around items-center px-3 py-1 w-xl font-medium text-gray-700 ">
                    <li className="hover:text-gray-900">
                        <Link to="/">Inicio</Link>
                    </li>
                    <li className="hover:text-gray-900">
                        <button
                        className="cursor-pointer"
                        onClick={()=>setOpenDropdown(!openDropdown)}>
                            Productos
                            {openDropdown ? (<FontAwesomeIcon icon={faCaretUp} style={{color: "#5f6063",}} />):(<FontAwesomeIcon icon={faCaretDown} style={{color: "#5f6063",}} />)}
                             
                        </button>
                         {/* <!-- Dropdown menu --> */}
                        <div 
                        id="dropdownNavbar" 
                        className={`z-10 absolute rigth-0 top-17 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 ${openDropdown ? 'block':'hidden'}`}>
                            <ul className="py-2 text-sm text-gray-700 dark:text-gray-400" aria-labelledby="dropdownLargeButton">
                            <li>
                                <Link to="/ropa-masculina" className="block px-4 py-2 hover:bg-gray-100 ">Ropa Masculina</Link>
                            </li>
                            <li>
                                <Link to="/ropa-femenina" className="block px-4 py-2 hover:bg-gray-100 ">Ropa Femenina</Link>
                            </li>
                            <li>
                                <Link to="/electronica" className="block px-4 py-2 hover:bg-gray-100">Electrónica</Link>
                            </li>
                            <li>
                                <Link to="/joyeria" className="block px-4 py-2 hover:bg-gray-100">Joyería</Link>
                            </li>
                            </ul>
     
                        </div>
                        
                    </li>
                    <li className="hover:text-gray-900">
                        <Link to="/contacto">Contacto</Link>
                    </li>
                    <li className="hover:text-gray-900">
                        <Link to="/servicio">Servicio</Link>
                    </li>
                </ul>
                <CarritoOffcanvas />
            </div>
            <div 
            className={ `${toggle ? 'block' : 'hidden'} mx-10`}>
                <ul className="flex flex-col gap-4  px-3 py-1 w-full font-medium text-lg md:hidden text-gray-700 ">
                    <li>
                        <Link to="/" >Inicio</Link>
                    </li>
                    <li>
                        <button
                        className="cursor-pointer"
                        onClick={()=>setOpenDropdown(!openDropdown)}> 
                            Productos
                            {openDropdown ? (<FontAwesomeIcon icon={faCaretUp} style={{color: "#5f6063",}} />):(<FontAwesomeIcon icon={faCaretDown} style={{color: "#5f6063",}} />)}
                        </button>
                        {/* <!-- Dropdown menu --> */}
                        <div id="dropdownNavbar" 
                        className={`z-10 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-72 ${openDropdown ? 'block':'hidden'}`}>
                            <ul className="py-2 text-sm text-gray-700 dark:text-gray-400 " aria-labelledby="dropdownLargeButton">
                                <li>
                                    <Link to="/ropa-masculina" className="block px-4 py-2 hover:bg-gray-100 ">Ropa Masculina</Link>
                                </li>
                                <li>
                                    <Link to="/ropa-femenina" className="block px-4 py-2 hover:bg-gray-100 " >Ropa Femenina</Link>
                                </li>
                                <li>
                                    <Link to="/electronica" className="block px-4 py-2 hover:bg-gray-100" >Electrónica</Link>
                                </li>
                                <li>
                                    <Link to="/joyeria" className="block px-4 py-2 hover:bg-gray-100">Joyería</Link>
                                </li>
                            </ul>
     

                        </div>
                    </li>
                    <li>
                        <Link to="/contacto">Contacto</Link>
                    </li>
                    <li>
                        <Link to="/servicio">Servicio</Link>
                    </li>
                </ul>
                <CarritoOffcanvas />
            </div>
            
        </nav>
    )
}