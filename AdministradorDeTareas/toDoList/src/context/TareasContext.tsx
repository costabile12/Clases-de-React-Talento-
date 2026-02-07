
import { createContext, useEffect, useState } from "react";

interface ITarea {
    id: number
    tarea: string
    completa: boolean

}


interface ITareasContext {
    tareas:ITarea[]
    agregarTarea: (tarea:ITarea) => void
    editarTarea: (id:number, tarea:ITarea) => void
    eliminarTarea: (id:number) => void
    loading: boolean
    error: string | null
}

export const TareasContext = createContext<ITareasContext>({
    tareas: [],
    agregarTarea: () => {},
    editarTarea: () => {},
    eliminarTarea: () => {},
    loading: false,
    error: null
});

interface IChildren {
    children:React.ReactNode
}

export const TareasProvider = ({children}:IChildren) => {
    
    const [tareas, setTareas] = useState<ITarea[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const API_URL = "https://69373700f8dc350aff33b115.mockapi.io/toDoList/tareas"
    
    useEffect (()=>{
        const getTareas = async () => {

            const res = await fetch(API_URL);

            try {
                if(!res.ok) {
                    throw new Error("No se pudieron cargar las tareas");
                }

                const data: ITarea[] = await res.json();
                setTareas(data || []);

            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Error desconocido");
                }
            } finally {
                setLoading(false)
            }

            
        }
        getTareas();
    },[]);
    
    //Funcion que agrega tareas
    const agregarTarea = async (tarea: ITarea) => {
        try {
            const res = await fetch(API_URL, {
                method:'POST',
                headers: {
                    'Content-Type':'application/json',
                },
                body: JSON.stringify(tarea)
            })

            if (!res.ok) {
                throw new Error("Error al agregar producto");
            }
            const data: ITarea = await res.json();
            setTareas([...tareas, data]);
        }
        catch  (err){
            if (err instanceof Error) {
                console.error(err.message);
            } else {
                console.error("Error desconosido ");
            }

        }
    }

    //Funcion para editar tarea
    const editarTarea = async (id: number, tareaActualizada:ITarea) => {
        try {
            const res= await fetch(`${API_URL}/${id}`, {
                method:'PUT',
                headers : {'Content-Type':'application/json'},
                body: JSON.stringify(tareaActualizada),
            })
            if (!res.ok){
                throw new Error("Error al editar tarea");
            }
            const data:ITarea = await res.json();
            setTareas(tareas.map(t => t.id === id ? data:t));
        } catch (err) {
            if (err instanceof Error ) {
                console.error(err.message);
            } else {
                console.error("Error desconocido")
            }
        }
    }
    //ELIMINAR TAREA
    const eliminarTarea = async (id: number) => {
        try {
            await fetch(API_URL, {
                method:'DELETE'
            });

            setTareas(tareas.filter(t => t.id !== id));


        } catch (err) {
            if (err instanceof Error) {
                console.error(err.message)
            } else {
                console.error("Error desconocido")
            }
            
        }
    }

    return(
        <TareasContext.Provider value={{tareas, agregarTarea, eliminarTarea, editarTarea, loading, error}}>
            {children}
        </TareasContext.Provider>
    )
}