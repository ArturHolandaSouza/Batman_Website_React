import React from "react";
import Logo from "../../assets/Batman_Logo.png"
import "./styles.css"

function Footer() {
return (
    <footer>
        <nav className="footer-navigation">
            <ul className="footer-list">
                <a href="./index.html">
                    <li>Home</li>
                </a>
                <a href="./contato.html">
                    <li>Contato</li>
                </a>
                <a href="./fotos.html">
                    <li>Fotos</li>
                </a>
                <a href="./comentarios.html">
                    <li>Comentários</li>
                </a>
            </ul>
        </nav>
        <img id="logo" src={Logo}/>
        <span>Todos os direitos reservados ©</span>
        <span>Desenvolvido por Artur Holanda de Souza</span>
    </footer>
)

}

export default Footer;