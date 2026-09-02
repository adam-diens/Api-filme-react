import { createContext, useContext, useState } from "react";

// OBS: Autenticação simples baseada em localStorage, sem backend.
// Serve para fins didáticos deste projeto — não use este padrão em produção,
// já que a senha fica salva em texto puro no navegador do usuário.

const AuthContext = createContext(null);

const USERS_KEY = "cineapp_users";
const SESSION_KEY = "cineapp_session";

function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

    const register = (username, password) => {
        const cleanUsername = username.trim();

        if (!cleanUsername || !password) {
            return { success: false, message: "Preencha usuário e senha." };
        }

        const users = readJSON(USERS_KEY, []);
        const alreadyExists = users.some(
            (u) => u.username.toLowerCase() === cleanUsername.toLowerCase()
        );

        if (alreadyExists) {
            return { success: false, message: "Esse nome de usuário já está em uso." };
        }

        const updatedUsers = [...users, { username: cleanUsername, password }];
        localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

        const sessionUser = { username: cleanUsername };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);

        return { success: true };
    };

    const login = (username, password) => {
        const cleanUsername = username.trim();
        const users = readJSON(USERS_KEY, []);

        const found = users.find(
            (u) =>
                u.username.toLowerCase() === cleanUsername.toLowerCase() &&
                u.password === password
        );

        if (!found) {
            return { success: false, message: "Usuário ou senha inválidos." };
        }

        const sessionUser = { username: found.username };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);

        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem(SESSION_KEY);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
