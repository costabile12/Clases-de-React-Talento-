export const Botones  = () => {
    
    const botones = ["Aceptar", "Cancelar", "Eliminar"];

    const estilosBoton = {
        padding : "10px 20px",
        margin : "5px",
        border : "none",
        borderRadius : "5px",
        cursor : "pinter",
        fontWeigth : "bold"
    };

    const coloresBoton = {
        Aceptar : "#00ff00",
        Cancelar: "#FF8800",
        Eliminar : "#ff0000"
    };
    
    
    return(
        <div>
            {botones.map( (btn) => (
                <button 
                key={btn}
                // spread operator => ...algo 
                style={{...estilosBoton, backgroundColor: coloresBoton[btn], color: "#fff"}}
                onClick={ () => alert("Presionaste un boton")}
                >
                    {btn}
                </button>
            ))}
        </div>
    )
}