import styled from "styled-components";
import { Link } from "react-router-dom";

export const Nav = styled.nav`
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1rem 2rem;
    background-color: #1a1a1a;
    border-bottom: 1px solid #2a2a2a;
    flex-wrap: wrap;

    @media (max-width: 768px) {
        gap: 1rem;
    }
`;

export const Logo = styled(Link)`
    font-size: 1.4rem;
    font-weight: 900;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    white-space: nowrap;
`;

export const MenuToggle = styled.button`
    display: none;
    background: none;
    border: 1px solid #333;
    border-radius: 8px;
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
        font-size: 0.95rem;
        opacity: 0.85;
        transition: opacity 0.2s;
    }

    a:hover,
    a.active {
        opacity: 1;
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
    white-space: nowrap;

    button {
        background: none;
        border: 1px solid #444;
        color: #fff;
        border-radius: 15px;
        padding: 0.4rem 1rem;
        cursor: pointer;
        font-size: 0.85rem;
        transition: background-color 0.2s;
    }

    button:hover {
        background-color: #2a2a2a;
    }

    a {
        opacity: 0.85;
    }

    a:hover {
        opacity: 1;
    }
`;
