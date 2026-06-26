//import del css
import "../assets/css/Navbar.css"
//import el componente
import CartWidget from "./CartWidget"

//IMPORTO LA IMG DE SRC
import logo from "../assets/logo-shop.png"

import { NavLink } from "react-router-dom"
const Navbar = () => {
//logica
    return(
        <nav className='nav-container'>
            <NavLink to="/" className="anchor-nav">
                <img alt='logo' src={logo} className="logo"/>
            </NavLink>
            <NavLink to="/category/nuevos" className="anchor-nav">Nuevos</NavLink>
            <NavLink to="/category/ofertas" className="anchor-nav">Ofertas</NavLink>
            <NavLink to="/category/mas vendidos" className="anchor-nav">Mas Vendidos</NavLink>
            <CartWidget compra={15} />
        </nav>
    )

}

export default Navbar