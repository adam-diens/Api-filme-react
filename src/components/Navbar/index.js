import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import SearchBar from "../SearchBar";
import { Nav, Logo, MenuToggle, Links, UserArea } from "./style";

function Navbar() {
    const { user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <Nav>
            <Logo to="/">CineApp</Logo>

            <MenuToggle onClick={() => setMenuOpen((open) => !open)}>☰</MenuToggle>

            <Links $open={menuOpen}>
                <NavLink to="/" end onClick={() => setMenuOpen(false)}>
                    Home
                </NavLink>
                <NavLink to="/categorias" onClick={() => setMenuOpen(false)}>
                    Categorias
                </NavLink>
                <NavLink to="/favoritos" onClick={() => setMenuOpen(false)}>
                    Meus Favoritos
                </NavLink>
            </Links>

            <SearchBar />

            <UserArea>
                {user ? (
                    <>
                        <span>Olá, {user.username}</span>
                        <button type="button" onClick={logout}>
                            Sair
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Entrar</Link>
                        <Link to="/registrar">Cadastrar</Link>
                    </>
                )}
            </UserArea>
        </Nav>
    );
}

export default Navbar;
