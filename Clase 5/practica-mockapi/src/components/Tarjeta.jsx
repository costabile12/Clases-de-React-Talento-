
import Card from 'react-bootstrap/Card';

export const Tarjeta = ({usuario}) => {

    if (!usuario) return null; // evita que explote

    return(

        <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src={usuario.avatar

            } />
            <Card.Body>
                <Card.Title>{usuario.name}</Card.Title>
                <Card.Text className='d-flex flex-column'>
                    <span>Edad: {usuario.edad}</span>
                    <span>Empleo: {usuario.job}</span>
                    <span>Correo: {usuario.contactos.map((c)=>(c.email))}</span>
                </Card.Text>
            </Card.Body>
        </Card>

    )
}