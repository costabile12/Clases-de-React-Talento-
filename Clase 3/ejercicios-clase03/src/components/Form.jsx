import React from "react";


export const Form = () => {

    

    return(
        <form className="  border-black px-10 py-12 rounded-2xl w-max mx-auto my-12 bg-neutral-800 text-white drop-shadow-xl/50 ">
            <div className="mb-4">
                <label htmlFor="fullName" className="font-semibold">Name and lastname</label>
                <input type="text" name="fullName" id="fullName"  required className="border rounded-xl px-2 py-1.5 ml-2 focus:outline-none"/>
            </div>

            <div className="mb-4">
                <label htmlFor="age" className="font-semibold">Age</label>
                <input type="number" name="age" id="age" min={1} max={120} required className="border px-2 py-1.5 ml-2 rounded-xl focus:outline-none"></input>
            </div>


            <div className="mb-4">
                <label htmlFor="birthdate" className="font-semibold">Birthdate</label>
                <input type="date" name="birthdate" id="birthdate" required className="border px-2 py-1.5 ml-2 rounded-xl focus:outline-none"></input>
            </div>

            <div className="mb-4">
                <label htmlFor="email" className="font-semibold">E-mail</label>
                <input type="email" name="email" id="email" required className="border px-2 py-1.5 ml-2 rounded-xl focus:outline-none"></input>
            </div>

            <div className="mb-0 flex justify-center items-center gap-6 text-white font-bold font-mono text-lg ">
                <input type="submit" value="Send" className="border px-3 py-1 rounded-2xl cursor-pointer bg-indigo-700 hover:bg-indigo-900"/>
                <input type="reset" value="Clean" className="border px-3 py-1 rounded-2xl cursor-pointer bg-indigo-700 hover:bg-indigo-900" />
            </div>

        </form>
    );
};