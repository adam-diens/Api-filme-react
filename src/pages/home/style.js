import styled from "styled-components";

export const Container = styled.div`
    max-width: 1440px;
    margin: 0 auto;
    padding: 2.5rem clamp(1.25rem, 4vw, 4.5rem) 5rem;

    h1 {
        text-align: center;
        margin: 1rem 0 2.5rem;
        font-size: clamp(1.85rem, 3vw, 2.8rem);
    }
`;

export const Header = styled.div`
    margin-bottom: 3.5rem;
    padding: clamp(2rem, 5vw, 4.5rem);
    background: linear-gradient(120deg, rgba(91, 51, 184, 0.96), rgba(126, 87, 220, 0.8) 55%, rgba(236, 72, 153, 0.72));
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 24px;
    box-shadow: 0 25px 70px rgba(79, 45, 160, 0.22);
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
        max-width: 540px;
        font-size: clamp(2.2rem, 5vw, 4.25rem);
        line-height: 0.96;
    }
`;

export const SectionTitle = styled.h2`
    font-size: 1.45rem;
    margin: 4rem 0 1.5rem;

    &:first-of-type {
        margin-top: 0;
    }
`;

export const Rating = styled.span`
    display: inline-block;
    font-size: 0.85rem;
    font-weight: 700;
    color: #fbbf24;
    margin: 0.75rem 0 0.25rem;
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
    grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
    gap: 2.4rem 1.25rem;
`;

export const Movie = styled.li`
    display: flex;
    flex-direction: column;
    align-items: center;
    align-items: stretch;
    position: relative;
    min-width: 0;
    img {
        width: 100%;
        aspect-ratio: 2 / 3;
        object-fit: cover;
        border-radius: 14px;
        margin-bottom: 0;
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    img:hover {
        transform: translateY(-7px);
        box-shadow: 0 20px 32px rgba(0, 0, 0, 0.48);
    }
    span {
        font-weight: bold;
        font-size: 1rem;
        line-height: 1.25;
        text-align: left;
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
    padding: 0.64rem 1.05rem;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 999px;
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
    font-weight: 700;
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 250ms;

    &:hover {
        background-color: #fff;
        color: #1b1135;
        transform: translateY(-2px);
    }
`;
