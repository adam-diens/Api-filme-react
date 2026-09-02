import styled from "styled-components";

export const HeartBtn = styled.button`
    border: none;
    background: transparent;
    color: ${(props) => (props.$active ? "#e63950" : "#ffffff")};
    font-size: 1.7rem;
    line-height: 1;
    cursor: pointer;
    transition: transform 0.2s;
    padding: 0;

    &:hover {
        transform: scale(1.2);
    }
`;
