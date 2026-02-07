import React from "react";

export const Nav = () => {
    return (
        <nav className="bg-zinc-800 text-white font-bold p-4 shadow-md shadow-gray-600">
            <ul className="flex justify-around list-none">
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
    );
};