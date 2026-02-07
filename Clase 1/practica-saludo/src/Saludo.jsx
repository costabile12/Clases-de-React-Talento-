import "./Saludo.css"


export const Saludo = ({nombre}) => {
    return(
        <div className="contenedor">
            <h1>Hola {nombre}</h1>
        </div>
    )
}