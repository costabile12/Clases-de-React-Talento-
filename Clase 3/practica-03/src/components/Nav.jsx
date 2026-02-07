import React from "react";

export const Nav = () => {
    return (
        <nav className="bg-gray-800 text-white p-2.5">
            <ul className="flex justify-around m-0 list-none">
                <li>
                    <a className="text-white " href="#">Home</a>
                </li>

                <li>
                    <a className="text-white" href="#">About</a>
                </li>

                <li>
                    <a className="text-white" href="#">Contact</a>
                </li>
            </ul>
        </nav>
    );
};