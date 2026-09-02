import styled from "styled-components";

export const SearchContainer = styled.div`
    position: relative;
    flex: 1;
    max-width: 420px;
    min-width: 160px;
`;

export const Input = styled.input`
    width: 100%;
    padding: 0.6rem 1rem;
    border-radius: 20px;
    border: 1px solid #333;
    background-color: #1c1c1c;
    color: #fff;
    font-size: 0.9rem;
    outline: none;

    &:focus {
        border-color: #764ba2;
    }
`;

export const ResultsDropdown = styled.ul`
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    background-color: #1c1c1c;
    border: 1px solid #333;
    border-radius: 10px;
    list-style: none;
    max-height: 400px;
    overflow-y: auto;
    z-index: 50;
`;

export const ResultItem = styled.li`
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    cursor: pointer;

    &:hover {
        background-color: #2a2a2a;
    }

    span {
        font-size: 0.9rem;
    }
`;

export const ResultImg = styled.img`
    width: 32px;
    height: 46px;
    object-fit: cover;
    border-radius: 4px;
    background-color: #333;
    flex-shrink: 0;
`;
