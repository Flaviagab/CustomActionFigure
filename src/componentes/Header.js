import "./Headers.css";

function Header() {
    return (
        <header className="header">
            {/* ÁREA DA LOGO E DO NOME DA LOJA */}
            <div className="logo">
                <h1>CUSTOM ACTION FIGURES</h1>
            </div>

            {/* ÁREA DO MENU DE NAVEGAÇÃO */}
            <nav className="menu_header">
                <a href="#">Home</a>
                <a href="#">Produtos</a>
                <a href="#">Contato</a>
                <a href="#">Sobre</a>
            </nav>

        </header>
    )
}

export default Header;