import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import { useAuth } from "../../context/AuthContext";
import { Container, Movie, MovieList, Btn } from "../home/style";

const imagePath = "https://image.tmdb.org/t/p/w500";

function Favorites() {
    const { favorites, toggleFavorite } = useFavorites();
    const { user } = useAuth();
    const [copied, setCopied] = useState(false);

    const shareUrl = `${window.location.origin}/lista?ids=${favorites
        .map((m) => m.id)
        .join(",")}`;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Minha lista de filmes",
                    text: "Dá uma olhada na minha lista de filmes!",
                    url: shareUrl,
                });
                return;
            } catch {
                // usuário cancelou o compartilhamento nativo, tenta copiar o link
            }
        }

        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.prompt("Copie o link da sua lista:", shareUrl);
        }
    };

    return (
        <Container>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                }}
            >
                <h1>{user ? `Favoritos de ${user.username}` : "Meus Favoritos"}</h1>
                {favorites.length > 0 && (
                    <Btn type="button" onClick={handleShare} style={{ marginTop: 0 }}>
                        {copied ? "Link copiado!" : "Compartilhar minha lista"}
                    </Btn>
                )}
            </div>

            {!user && (
                <p style={{ marginTop: "1rem", opacity: 0.8 }}>
                    Você não está logado — seus favoritos ficam salvos apenas neste
                    dispositivo. <Link to="/login">Entre</Link> para manter sua lista
                    sempre com você.
                </p>
            )}

            {favorites.length === 0 ? (
                <p style={{ textAlign: "center", fontSize: "1.2rem", marginTop: "4rem" }}>
                    Você ainda não adicionou nenhum filme aos favoritos.
                </p>
            ) : (
                <MovieList style={{ marginTop: "2rem" }}>
                    {favorites.map((movie) => (
                        <Movie key={movie.id}>
                            {movie.poster_path && (
                                <img
                                    src={`${imagePath}${movie.poster_path}`}
                                    alt={movie.title}
                                />
                            )}
                            <span>{movie.title}</span>
                            <div style={{ display: "flex", gap: "0.7rem", marginTop: "0.5rem" }}>
                                <Link to={`/filme/${movie.id}`}>
                                    <Btn>Detalhes</Btn>
                                </Link>
                                <Btn type="button" onClick={() => toggleFavorite(movie)}>
                                    Remover
                                </Btn>
                            </div>
                        </Movie>
                    ))}
                </MovieList>
            )}
        </Container>
    );
}

export default Favorites;
