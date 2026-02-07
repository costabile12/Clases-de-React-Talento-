import { useParams } from "react-router-dom"

export const Perfil = () => {
    const {user} = useParams()
    
    return(
        <>
            <h1>Perfil</h1>
            <p>Este es el perfil del usuario: {user}</p>
        </>

    )
}