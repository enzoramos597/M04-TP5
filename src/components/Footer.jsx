import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <footer className="mt-auto backdrop-blur bg-neutral-950/50 border-t border-neutral-800 py-4 text-neutral-400 text-sm">
            <div className="flex justify-between items-center px-4">
                {/* Un div vacío para empujar el contenido central y derecho */}
                <div></div> 
                <div className="text-center">
                    © {new Date().getFullYear()} Modulo 5 - Sprint 5. Todos los derechos son reservados.
                </div>
                <Link
                    to="/contacto"
                    className="hover:text-red-400 transition flex items-center gap-1"
                    title="Contáctanos"
                >
                    <i className="bi bi-envelope-at-fill text-3xl"></i> Contáctanos
                </Link>
            </div>
        </footer>
    );
};

export default Footer;

