import { useNavigate } from "react-router-dom"
import { Button, Form, Container } from "react-bootstrap";
import { useAuthContext } from "../context/AuthContext";
import { useState } from "react";

export const Login = () => {
    
    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);
    const [error, setError] = useState(null);

    const {login} = useAuthContext();
    const navigate = useNavigate();


    const handleLogin = (e) => {
        e.preventDefault();

        // Simulo la autenticacion
        const succes = login(username,password);
        if(succes){
          navigate("/admin");
        }else {
          setError("Usuario o contraseña incorrectos");
        }
        
        //setAuth(true);

        //Redirjo al admin
        navigate("/admin")
    }
    
    return (
    <Container className="my-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-3 text-center">Iniciar Sesión</h2>
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Usuario</Form.Label>
          <Form.Control 
          type="text" 
          placeholder="Ingresá tu usuario" 
          required
          onChange={(e)=>setUsername(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control 
          type="password" 
          placeholder="********" 
          required
          onChange={(e) => setPassword(e.target.value)} />
        </Form.Group>

        <Button variant="dark" type="submit" className="w-100">
          Entrar
        </Button>
        {error && <div className="alert alert-danger mt-3">{error}</div>}
      </Form>
    </Container>
    )
}