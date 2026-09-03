import styled from "styled-components";
import { Link } from "react-router-dom";

export const Nav = styled.nav`
    display: flex;
    align-items: center;
    gap: 1.75rem;
    min-height: 76px;
    padding: 0.9rem clamp(1.25rem, 4vw, 4.5rem);
    background: rgba(8, 9, 13, 0.78);
    border-bottom: 1px solid var(--line);
    backdrop-filter: blur(18px);
    position: sticky;
    top: 0;
    z-index: 40;
    flex-wrap: wrap;

    @media (max-width: 768px) {
        gap: 1rem;
    }
`;

export const Logo = styled(Link)`
    font-family: 'Outfit', sans-serif;
    font-size: 1.55rem;
    font-weight: 800;
    letter-spacing: -0.06em;
    background: linear-gradient(135deg, #fff 15%, #c4b5fd 55%, #f0abfc 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    white-space: nowrap;
`;

export const MenuToggle = styled.button`
    display: none;
    background: none;
    border: 1px solid var(--line);
    border-radius: 10px;
    color: #fff;
    font-size: 1.2rem;
    padding: 0.3rem 0.7rem;
    cursor: pointer;

    @media (max-width: 700px) {
        display: block;
    }
`;

export const Links = styled.div`
    display: flex;
    gap: 1.2rem;
    align-items: center;

    a {
        color: var(--muted);
        font-size: 0.9rem;
        font-weight: 600;
        transition: color 0.2s;
    }

    a:hover,
    a.active {
        color: #fff;
    }

    @media (max-width: 700px) {
        display: ${(props) => (props.$open ? "flex" : "none")};
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        order: 3;
    }
`;

export const UserArea = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-left: auto;
    font-size: 0.9rem;
    color: var(--muted);
    white-space: nowrap;

    button {
        background: none;
        border: 1px solid var(--line);
        color: #fff;
        border-radius: 999px;
        padding: 0.48rem 1rem;
        cursor: pointer;
        font-size: 0.85rem;
        transition: background-color 0.2s;
    }

    button:hover {
        background-color: rgba(255, 255, 255, 0.08);
    }

    a {
        opacity: 0.85;
    }

    a:hover {
        opacity: 1;
    }
`;
