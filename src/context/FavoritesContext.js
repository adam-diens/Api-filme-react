import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext(null);

function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function FavoritesProvider({ children }) {
    const { user } = useAuth();
    const storageKey = `cineapp_favorites_${user ? user.username : "convidado"}`;

    const [favorites, setFavorites] = useState(() => readJSON(storageKey, []));

    // Recarrega a lista correta sempre que o usuário loga/desloga
    useEffect(() => {
        setFavorites(readJSON(storageKey, []));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [storageKey]);

    const persist = (list) => {
        setFavorites(list);
        localStorage.setItem(storageKey, JSON.stringify(list));
    };

    const isFavorite = (movieId) => favorites.some((m) => m.id === movieId);

    const toggleFavorite = (movie) => {
        if (isFavorite(movie.id)) {
            persist(favorites.filter((m) => m.id !== movie.id));
        } else {
            persist([
                ...favorites,
                {
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                },
            ]);
        }
    };

    return (
        <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export const useFavorites = () => useContext(FavoritesContext);
