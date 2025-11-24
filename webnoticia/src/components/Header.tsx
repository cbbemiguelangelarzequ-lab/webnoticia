import React, { useState } from "react";
import "./Header.css";
import logo from "../assets/logo.png";

const Header: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log("Buscando:", searchQuery);
            // Aquí puedes implementar la lógica de búsqueda
        }
    };

    return (
        <header className="header">
            {/* Primera fila: Logo y fecha */}
            <div className="header__top">
                <div className="header__brand">
                    <img src={logo} alt="Logo" />
                    <span>WebSoft Noticias</span>
                </div>
                <div className="header__info">
                    <span className="header__date">
                        {new Date().toLocaleDateString("es-BO", {
                            weekday: "long",
                            day: "numeric",
                            month: "long"
                        })}
                    </span>
                </div>
            </div>

            {/* Segunda fila: Navegación y buscador */}
            <div className="header__bottom">
                <nav className="header__menu">
                    <a href="#" className="header__menu-item header__menu-item--home">
                        🏠 INICIO
                    </a>
                    <a href="#" className="header__menu-item">ÚLTIMAS</a>
                    <a href="#" className="header__menu-item">POLÍTICA</a>
                    <a href="#" className="header__menu-item">ECONOMÍA</a>
                    <a href="#" className="header__menu-item">TECNOLOGÍA</a>
                    <a href="#" className="header__menu-item">DEPORTES</a>
                </nav>

                <form className="header__search" onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Buscar en el sitio..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="header__search-input"
                    />
                    <button type="submit" className="header__search-button">
                        🔍
                    </button>
                </form>
            </div>
        </header>
    );
};

export default Header;
