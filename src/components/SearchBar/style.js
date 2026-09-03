import styled from "styled-components";

export const SearchContainer = styled.div`
    position: relative;
    flex: 1;
    max-width: 380px;
    min-width: 160px;
`;

export const Input = styled.input`
    width: 100%;
    padding: 0.68rem 1rem 0.68rem 2.4rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.055);
    color: #fff;
    font-size: 0.9rem;
    outline: none;

    &:focus {
        border-color: var(--purple-light);
        box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.16);
    }
`;

export const ResultsDropdown = styled.ul`
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    background: #171b25;
    border: 1px solid var(--line);
    border-radius: 14px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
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
        background-color: rgba(255, 255, 255, 0.06);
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
