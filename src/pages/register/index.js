import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
    Container,
    Form,
    Title,
    Field,
    Label,
    Input,
    Button,
    ErrorMsg,
    SwitchText,
} from "../../styles/auth";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }

        if (password.length < 4) {
            setError("A senha deve ter pelo menos 4 caracteres.");
            return;
        }

        const result = register(username, password);
        if (result.success) {
            navigate("/");
        } else {
            setError(result.message);
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Title>Criar Conta</Title>

                {error && <ErrorMsg>{error}</ErrorMsg>}

                <Field>
                    <Label htmlFor="username">Usuário</Label>
                    <Input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                        required
                    />
                </Field>

                <Field>
                    <Label htmlFor="password">Senha</Label>
                    <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </Field>

                <Field>
                    <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </Field>

                <Button type="submit">Cadastrar</Button>

                <SwitchText>
                    Já tem conta? <Link to="/login">Entrar</Link>
                </SwitchText>
            </Form>
        </Container>
    );
}

export default Register;
