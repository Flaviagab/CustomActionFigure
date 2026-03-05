import "./Headers.css";
import { Link } from "react-router-dom";

function Header() {
    return (

        <header className="header">
            {/* ÁREA DA LOGO E DO NOME DA LOJA */}
            <div className="logo">
                <Link to="/" className="logo-link">
                    <strong>CUSTOM</strong> ACTION FIGURES
                </Link>
            </div>

            {/* ÁREA DO MENU DE NAVEGAÇÃO */}
            <nav className="menu_header">
                <Link to="/">Home</Link>
                <Link to="/produtos">Produtos</Link>
                <Link to="/contato">Contato</Link>
                <Link to="/sobre">Sobre</Link>
            </nav>

        </header>
    )
}

export default Header;