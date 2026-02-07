import { useContext, useState } from "react";
import { TareasContext } from "../context/TareasContext";

export const ListDeTareas = () => {



    const { tareas, eliminarTarea, editarTarea, agregarTarea } = useContext(TareasContext);

    interface Iform {
        tarea: string,
        completa: boolean | null
    }

    const [form, setForm] = useState<Iform>({
        tarea:"",
        completa:null
    })


    const [editId, setEditId] = useState<number | null>(null);
    const [show, setShow] = useState(false);

    const handleEdit = (id:number) => {
        
        const tarea = tareas.find(t => t.id === id);
        if (!tarea) return;
        setForm({
            tarea: tarea.tarea,
            completa: tarea.completa,
        })
        setEditId(id);
        setShow(true)
    }

    const handleAgregar = () => {
        setForm({
            tarea:"",
            completa:null
        })
        setEditId(null)
        setShow(true)
    }

    const handleSubmit = (e:React.FormEvent) => {
        e.preventDefault();

        if(editId !== null) {
            editarTarea(editId, {
                id:editId,
                tarea: form.tarea,
                completa: Boolean(form.completa)
            })
        } else {
            agregarTarea({
                id: Date.now(),
                tarea: form.tarea,
                completa: Boolean(form.completa)
            })
        }
        setShow(false);
        setEditId(null);
        setForm({
            tarea:"",
            completa: null
        })
    }



    return (
        <>
            <button 
            aria-label="Agregar tarea" 
            className="mb-8 mx-8 shadow cursor-pointer px-3 py-2 rounded-xl bg-emerald-500 text-white font-bold active:bg-emerald-700 hover:scale-110"
            onClick={handleAgregar}
            >Agregar Tarea
            </button>

            <div className="relative w-full overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">      
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="bg-amber-200 border-b border-default">
                        <tr className="px-6 py-3 font-medium text-center ">
                            <th className="px-6 py-3 font-medium">Completada</th>
                            <th className="px-6 py-3 font-medium">Tarea</th>
                            <th className="px-6 py-3 font-medium">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tareas.map((t, i) => (
                            <tr 
                            key={t.id} 
                            className={ `${i % 2 === 0 ? "bg-amber-100":"bg-amber-200"}  border-b border-default text-center`}>
                                <td className="px-6 py-4 text-2xl">{t.completa ? "✅" : "❌"}</td>
                                <td className="px-6 py-4 whitespace-nowrap overflow-hidden text-ellipsis">{t.tarea}</td>
                                <td className="px-6 py-4 flex justify-center gap-12">
                                    <button 
                                        className="px-3 py-2 bg-red-500 text-white rounded-xl cursor-pointer hover:scale-110 active:bg-red-700  "
                                        onClick={() => eliminarTarea(t.id)}
                                    >
                                        Borrar
                                    </button>
                                    <button 
                                        className="px-3 py-2 bg-amber-500 text-white rounded-xl cursor-pointer active:bg-amber-700 hover:scale-110"
                                        onClick={() => handleEdit(t.id)}>
                                        Editar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal de editar o agregar */}
            {show && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="shadow bg-white px-3 py-4 rounded-xl w-2xs ">
                        <div className="flex flex-row-reverse items-center">
                            <button 
                            className="shadow rounded px-1 py-1 cursor-pointer hover:outline-2 outline-gray-300 active:bg-gray-200"
                            onClick={()=>setShow(false)}>
                                ❌
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div>
                                <h3 className="text-2xl text-neutral-700 font-mono mb-3">{editId ? "Editar":"Agregar"} tarea</h3>
                            </div>
                            <div>
                                <div className="flex flex-col mb-3 ">
                                    <label htmlFor="tarea" className="text-lg mb-1 font-mono text-neutral-600">Tarea</label>
                                    <input 
                                    id="tarea"
                                    type="text"
                                    name="tarea"
                                    value={form.tarea}
                                    onChange={(e) => setForm({...form, tarea:e.target.value})}
                                    className="outline-1 rounded mx-2 px-2 py-1 focus:outline-2" />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="completa" className="text-lg mb-1 font-mono text-neutral-600">Completada</label>
                                    <select 
                                    id="completa"
                                    name="completa"
                                    value={String(form.completa)} 
                                    onChange={(e)=> setForm({...form,
                                        completa:e.target.value === "true"
                                    })}
                                    className="block w-full px-2 py-1 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body rounded-xl ">
                                        <option selected>Elegi una opcion</option>
                                        <option value="true">Si</option>
                                        <option value="false">No</option>

                                    </select>
                                </div>

                                <div className="text-center">
                                    {editId ? (
                                        <button
                                        className="bg-amber-300 accent-amber-700 text-center shadow text-white rounded-xl px-2 py-1 font-semibold cursor-pointer w-full"
                                        >
                                            Editar
                                        </button>
                                    ):(
                                        <button 
                                        className="bg-emerald-500 active:bg-emerald-700text-center shadow text-white rounded-xl px-2 py-1 font-semibold cursor-pointer w-full">
                                            Agregar
                                        </button>
                                    )}

                                </div>


                            </div>

                        </form>
                    </div>


            </div>
            )}

        </>   
    );
};