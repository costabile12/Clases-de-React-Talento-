import React from "react";
import { Link, useLocation } from "react-router-dom";
import {useState} from "react"

export const Header = () => {
    const location = useLocation();
    const [menuDisplayed, setMenuDisplayed] = useState(false);
    const isActive = (path) => location.pathname === path;

    return (
        <header className={`bg-indigo-500 p-4 text-white  md:rounded-none transition-all duration-300 ease-in-out
        ${menuDisplayed ? "rounded-br-4xl rounded-bl-4xl":"rotate-none"} `}>
            <nav className="flex flex-col">

                <section className="fila1 flex justify-between items-center mb-4 md:mb-0 md:justify-around">

                    <div className="contenedor-logo flex flex-row items-center md:space-x-4">
                        <Link to="/" className="flex gap-5 items-center">
                            <div className="contenedor-imagen-logo h-12 w-12 mb-2 md:mb-0 bg-white">

                             </div>

                            <span className="hidden text-xl font-bold mb-4 md:mb-0 md:block">Logo Title</span>
                        </Link>


                    </div>
                    
                    <ul className="hidden md:flex flex-row space-y-4 md:space-y-0 md:space-x-4 font-semibold">
                        <li>
                            <Link
                                to="/"
                                className={isActive("/") ? "text-indigo-950" : "text-white"}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/shop"
                                className={isActive("/shop") ? "text-indigo-950" : "text-white"}
                            >
                                Shop
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                className={isActive("/contact") ? "text-indigo-950" : "text-white"}
                            >
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about"
                                className={isActive("/about") ? "text-indigo-950" : "text-white"}
                            >
                                About
                            </Link>
                        </li>
                    </ul>

                    <button className="block md:hidden border border-white w-max px-3 py-2 rounded-2xl  cursor-pointer active:bg-indigo-800 transition-colors duration-300 ease-in-out" onClick={() => {setMenuDisplayed(!menuDisplayed)}}>
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
                        </svg>
                    </button>

                </section>

                <ul className={`flex flex-col border-2 bg-indigo-400 border-white rounded-2xl px-6  space-y-4 font-bold md:hidden
                    overflow-hidden transition-all duration-300
                    ${menuDisplayed ? "max-h-96 opacity-100 py-3" : "max-h-0 opacity-0 pointer-events-none py-0"}
                `}>
                    <li>
                        <Link
                            to="/"
                            className={isActive("/") ? "text-indigo-950" : "text-white"}
                            onClick={() => {setMenuDisplayed(false)}}
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/shop"
                            className={isActive("/shop") ? "text-indigo-950" : "text-white"}
                            onClick={() => {setMenuDisplayed(false)}}
                        >
                            Shop
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/contact"
                            className={isActive("/contact") ? "text-indigo-950" : "text-white"}
                            onClick={() => {setMenuDisplayed(false)}}
                        >
                            Contact
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/about"
                            className={isActive("/about") ? "text-indigo-950" : "text-white"}
                            onClick={() => {setMenuDisplayed(false)}}
                        >
                            About
                        </Link>
                    </li>
                </ul>
            </nav>


        </header>
    );
}