import { useState } from "react";

export const CarritoOffcanvas = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botón para abrir */}
      <button
        onClick={() => setOpen(true)}
        className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition"
      >
        Abrir carrito
      </button>

      {/* Fondo oscuro */}
      {open && (
        <div
          onClick={() => setOpen(false)} // Cierra al hacer clic fuera
          className="fixed inset-0 bg-black/50 z-40"
        ></div>
      )}

      {/* Panel lateral */}
      <div
        className={`w-full fixed top-0 right-0 h-full md:w-96 bg-white shadow-lg transform transition-transform duration-300 z-40  ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 z-50">
          <h5 className="text-lg font-semibold">🛒 Carrito</h5>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-500 hover:text-gray-800 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <hr className="mx-6 border-gray-200 sm:mx-auto my-5 w-72"/>

        <div className="p-4 space-y-3">
          <p>Tu carrito está vacío.</p>
          {/* Ejemplo de producto */}
          {/* <div className="flex justify-between items-center">
            <span>Producto A</span>
            <span>$1000</span>
          </div> */}
        </div>
      </div>
    </>
  );
};