import { Link } from "react-router-dom";
import PELIFLIX from "../assets/Logo_2.png"

const Header = () => {
    const usuario = "Enzo"; // Ejemplo, en la app real vendría del contexto o props

    return (
        <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/70 border-b border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">

                {/* Logo que lleva al inicio */}
                <Link
                    to="/"
                    className="text-3xl font-extrabold text-red-600 tracking-tight hover:text-red-400 transition"
                >
                    <img src={PELIFLIX} alt="PELIFLIX" className="w-[140px] p-0.5"/>
                </Link>

                {/* Contenedor de los enlaces del medio */}
                <nav className="flex-grow flex justify-center items-center gap-10 text-sm font-medium">
                    <Link
                        to="/"
                        className="hover:text-red-400 transition flex items-center gap-1"
                    >
                        <i className="bi bi-house " title="Inicio"></i> <span className="text-xl">Inicio</span> 
                    </Link>
                    <Link
                        to="/items"
                        className="hover:text-red-400 transition flex items-center gap-1"
                    >
                        <i className="bi bi-film" title="Catálogo"><span className="text-xl"> Catálogo</span></i> 
                    </Link>
                                    
                </nav>

                {/* Navegación de la derecha (login y usuario) */}
                <div className="ml-auto flex items-center gap-4">                    
                    <span className="text-white font-medium">
                        {usuario && `Hola, ${usuario}`}
                    </span>
                    <Link
                        to="/login"
                        className="px-4 py-1 bg-red-600 hover:bg-red-500 rounded text-white font-medium transition"
                        title="Iniciar sesión"
                    >
                        Iniciar Sesión
                    </Link>
                    {/* Ícono de cambio de tema ahora en el centro */}
                    <button
                        className="text-white hover:text-red-500 transition text-lg ml-4"
                        title="Cambiar tema"
                    >
                        <i className="bi bi-brilliance"></i>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;  