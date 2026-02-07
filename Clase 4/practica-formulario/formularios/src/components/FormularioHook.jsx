import React from "react";
import { useForm } from "react-hook-form"

// useForm -> proporciona varias funciones para administrar formularios en tu app

//  *register -> Esta funcion se utiliza para registrar campos de formularios con React Hook Form

//  *handleSubmit -> Se utiliza para gestionar el envio de formularios. Utiliza una funcion de devolucion de llamada que se ejecuta al enviar el formulario

//  *errors ->  Esto representa un objeto que contiene cualquier error de validacion  que ocurra cuando se envia un formulario 

//  watch -> Esta funcion se utiliza para detectar cambios en campos especificos del formulario. Toma una matriz de nombres de campos del formulario y devuelve su valor actual   

export const FormularioHook = () => {
    
    // ¿Cómo configurar el formulario?

    const {register, handleSubmit, formState:{errors}} = useForm();

    const onSubmit = (data) => console.log(data);

    
    return(

        // ¿Cómo registrar campos de formulario?

        // *name: El nombre de campo de formulario 
        // *validationOptions: Un objeto opcional que contiene reglas de validacion que puede aplicar a un campo de formulario  

        //¿Cómo gestionar el envío de formularios ? -> usamos handleSubmit -> En este ejemplo, pasamos la onSubmitfunción a la handleSubmitfunción. Esta onSubmitse llamará al enviar el formulario y recibirá un objeto con los valores de cada campo.

        // ¿Cómo mostrar errores de validación? -> Puede utilizar el errors objeto para mostrar cualquier error de validación.
        
        // <form onSubmit={handleSubmit(onSubmit)}>
        //     <input name="firstName" {...register("firstName", {required:true})} />
        //     {errors.firstName && <p>This field is required </p>}
        //     {/*En el código anterior, usamos el errors objeto para mostrar un mensaje de error de validación si el firstNamecampo no está completo. También podemos mostrar mensajes de error para otras reglas de validación, como longitudes mínimas y máximas, expresiones regulares, etc. */}

        // </form>
        <>
            <h1> Formulario con Hook </h1>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col my-7 w-100 mx-auto border px-5 py-4 rounded-2xl bg-gradient-to-br from-black via-blue-950 to-blue-400 text-white">

                <label className="mb-2 font-mono">Email</label>
                <input type="email" {...register("email", {required: true, pattern:/^\S+@\S+$/i})} className="border mb-2 bg-neutral-100 rounded-lg text-black px-2 py-1" />
                {errors.email && <p className="text-red-600 text-xs my-1 font-light">Email is required and must be valid</p>}

                <label className="mb-2 font-mono">Password</label>
                <input type="password" {...register("password", {required:true})} className="border mb-2 bg-neutral-100 rounded-lg text-black px-2 py-1"/>
                {errors.password && <p className="text-red-600 text-xs my-1 font-light">Password is required</p>}

                <button type="submit" className="border my-4 w-max mx-auto px-5 py-1 rounded-2xl font-mono bg-zinc-100 text-blue-950 cursor-pointer hover:bg-zinc-300">Submit</button>
            </form> 
        
        </>

    

    
        
    
    );
};