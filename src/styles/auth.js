import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    justify-content: center;
    padding: 4rem 2rem;
`;

export const Form = styled.form`
    width: 100%;
    max-width: 380px;
    background-color: #1a1a1a;
    border: 1px solid #2a2a2a;
    border-radius: 1rem;
    padding: 2.5rem 2rem;
`;

export const Title = styled.h1`
    text-align: center;
    font-size: 1.6rem;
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
    border: 1px solid #333;
    background-color: #111;
    color: #fff;
    font-size: 1rem;
    outline: none;

    &:focus {
        border-color: #764ba2;
    }
`;

export const Button = styled.button`
    width: 100%;
    margin-top: 0.5rem;
    padding: 0.8rem;
    border: none;
    border-radius: 15px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
