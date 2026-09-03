import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    justify-content: center;
    min-height: calc(100vh - 76px);
    padding: 7rem 2rem;
    background: radial-gradient(circle at center, rgba(139, 92, 246, 0.17), transparent 28rem);
`;

export const Form = styled.form`
    width: 100%;
    max-width: 380px;
    background: rgba(23, 27, 37, 0.8);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 2.75rem 2.25rem;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.35);
`;

export const Title = styled.h1`
    text-align: center;
    font-size: 2rem;
    margin-bottom: 2rem;
`;

export const Field = styled.div`
    margin-bottom: 1.2rem;
`;

export const Label = styled.label`
    display: block;
    margin-bottom: 0.4rem;
    font-size: 0.85rem;
    opacity: 0.8;
`;

export const Input = styled.input`
    width: 100%;
    padding: 0.7rem 1rem;
    border-radius: 10px;
    border: 1px solid var(--line);
    background-color: rgba(0, 0, 0, 0.22);
    color: #fff;
    font-size: 1rem;
    outline: none;

    &:focus {
        border-color: var(--purple-light);
        box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.16);
    }
`;

export const Button = styled.button`
    width: 100%;
    margin-top: 0.5rem;
    padding: 0.8rem;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    color: #fff;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
        transform: scale(1.02);
    }
`;

export const ErrorMsg = styled.p`
    background-color: rgba(230, 57, 80, 0.15);
    border: 1px solid #e63950;
    color: #ff9aa6;
    padding: 0.6rem 0.8rem;
    border-radius: 8px;
    font-size: 0.85rem;
    margin-bottom: 1.2rem;
`;

export const SwitchText = styled.p`
    text-align: center;
    margin-top: 1.5rem;
    font-size: 0.85rem;
    opacity: 0.8;

    a {
        color: #a78bfa;
        font-weight: 700;
    }
`;
