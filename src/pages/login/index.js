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

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(username, password);
        if (result.success) {
            navigate("/");
        } else {
            setError(result.message);
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Title>Entrar</Title>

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
                        autoComplete="current-password"
                        required
                    />
                </Field>

                <Button type="submit">Entrar</Button>

                <SwitchText>
                    Ainda não tem conta? <Link to="/registrar">Cadastre-se</Link>
                </SwitchText>
            </Form>
        </Container>
    );
}

export default Login;
