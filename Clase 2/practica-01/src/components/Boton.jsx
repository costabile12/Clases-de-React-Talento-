
export const Boton = ( {texto, color} ) => {
    const estilo = {
        backgroundColor: color,
        color:"white",
        padding:"10px",
        border: "none",
        borderRadius : "15px",
        fontSize : "16px"
    };
    
    
    return (
        <button style={{...estilo}}>
            {texto}
        </button>
    );
} 