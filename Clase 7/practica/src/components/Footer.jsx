import { Container } from "react-bootstrap"
export const Footer = () => {
    return(
        <footer className="bg-dark text-white text-center p-5 mt-auto ">
            <Container>
                <ul className="d-flex justify-content-around align-items-center"> 
                    <li>
                        <a href="/">Home</a>
                    </li>
                    <li>
                        <a href="/">A</a>
                    </li>
                    <li>
                        <a href="/">b</a>
                    </li>
                    <li>
                        <a href="/">c</a>
                    </li>
                </ul>

                <div>
                    Marca
                </div>
            </Container>
        </footer>
    )
}