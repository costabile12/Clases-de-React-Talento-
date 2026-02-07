import Logo from "../assets/logo.png"

export const Footer = () => {
    return(
        <footer className="bg-white rounded-lg inset-shadow-sm shadow-sm  m-4 inset-x-0 bottom-0">
            <div className="flex flex-col justify-center items-center w-full max-w-7xl mx-auto p-4 md:py-8">
                <ul className="flex flex-wrap justify-around items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 gap-6">
                    <li>
                        <a href="#">Inicio</a>
                    </li>
                    <li>
                        <a href="#">¿Quiénes somos?</a>
                    </li>
                    <li>
                        <a href="#">¿Dónde estamos?</a>
                    </li>
                    <li>
                        <a href="#">Políticas</a>
                    </li>
                </ul>
                <a href="" className="my-3">
                    <img src={Logo} alt="Logo de marca" width={70} height={70}/>
                </a>
                <hr className="my-6 border-gray-300 sm:mx-auto lg:my-8 w-full"/>
                <span className="block text-sm text-gray-500 sm:text-center">&copy; Todos los derechos reservados</span>
            </div>
        </footer>
    )
}