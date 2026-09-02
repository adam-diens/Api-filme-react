import styled from "styled-components";

export const Container = styled.div`
    padding: 2rem;

    h1 {
        text-align: center;
        margin: 2rem 0;
    }
`;

export const Header = styled.div`
    margin-bottom: 3rem;
    padding: 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 1rem;
`;

export const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;

    @media (max-width: 768px) {
        flex-direction: column;
        text-align: center;
    }

    h1 {
        margin: 0;
        font-size: 2rem;
    }
`;

export const SectionTitle = styled.h2`
    font-size: 1.6rem;
    margin: 3rem 0 1.5rem;

    &:first-of-type {
        margin-top: 0;
    }
`;

export const Rating = styled.span`
    display: inline-block;
    font-size: 0.85rem;
    font-weight: 700;
    color: #ffd166;
    margin-bottom: 0.3rem;
`;

export const CardActions = styled.div`
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin-top: 0.5rem;
`;

export const MovieList = styled.ul`
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    column-gap: 3rem;
    row-gap: 4rem;
`;

export const Movie = styled.li`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    img {
        width: 180px;
        border-radius: 1rem;
        margin-bottom: 2rem;
        transition: all 0.3s;
    }
    img:hover {
        transform: scale(1.05);
    }
    span {
        font-weight: bold;
        font-size: 120%;
        text-align: center;
    }
    a {
        transition: all 0.3s;
    }
    a:hover {
        transform: scale(1.1);
    }
`;

export const Btn = styled.button`
    margin-top: 5px;
    padding: 0.7rem 3rem;
    border: none;
    border-radius: 15px;
    color: #212121;
    background-color: #ffffff;
    font-weight: 1000;
    font-size: 12px;
    cursor: pointer;
    transition: all 250ms;

    &:hover {
        background-color: #f0f0f0;
        transform: scale(1.05);
    }
`;
