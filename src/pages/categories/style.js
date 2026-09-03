import styled from "styled-components";

export const Container = styled.div`
    padding: 2rem;

    h1 {
        text-align: center;
        margin: 1rem 0 2.5rem;
    }
`;

export const CategoryList = styled.ul`
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.1rem;
    margin-bottom: 4rem;

    a {
        text-decoration: none;
        color: inherit;
    }
`;

export const CategoryCard = styled.li`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.92), rgba(219, 39, 119, 0.8));
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 18px;
    min-height: 128px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);

    &:hover {
        transform: translateY(-5px) scale(1.01);
        box-shadow: 0 18px 35px rgba(0, 0, 0, 0.35);
    }
`;

export const CategoryTitle = styled.h2`
    text-align: center;
    font-size: 1.5rem;
    color: white;
    font-weight: bold;
`;
