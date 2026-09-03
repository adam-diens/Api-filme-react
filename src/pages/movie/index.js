import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";
import "./styles.css";

const Movie = () => {
    const { id } = useParams();
    const imagePath = "https://image.tmdb.org/t/p/w500";

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const KEY = process.env.REACT_APP_KEY;

    const { user } = useAuth();
    const { isFavorite, toggleFavorite } = useFavorites();

    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");

    useEffect(() => {
        fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${KEY}&language=pt-BR`
        )
            .then((response) => {
                if (!response.ok) throw new Error("Filme não encontrado");
                return response.json();
            })
            .then((data) => {
                setMovie(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [id, KEY]);

    // Carrega os comentários salvos deste filme
    useEffect(() => {
        if (!id) return;
        try {
            const stored = JSON.parse(localStorage.getItem(`cineapp_comments_${id}`)) || [];
            setComments(stored);
        } catch {
            setComments([]);
        }
    }, [id]);

    const handleAddComment = (e) => {
        e.preventDefault();
        if (!commentText.trim() || !user) return;

        const newComment = {
            author: user.username,
            text: commentText.trim(),
            date: new Date().toISOString(),
        };

        const updated = [newComment, ...comments];
        setComments(updated);
        localStorage.setItem(`cineapp_comments_${id}`, JSON.stringify(updated));
        setCommentText("");
    };

    if (loading) return <div className="status-msg">Carregando detalhes do filme...</div>;
    if (error || !movie) return <div className="status-msg">Desculpe, não conseguimos encontrar este filme. {error}</div>;

    const favorite = isFavorite(movie.id);

    return (
        <div>
            <section className="movie-detail-hero">
                <h1>Detalhes do Filme</h1>
            </section>
            <img
                className="img_movie"
                src={`${imagePath}${movie.poster_path}`}
                alt={movie.title}
            />
            <div className="container">
                <h1>{movie.title}</h1>
                <h3>Data de lançamento: {new Date(movie.release_date).toLocaleDateString("pt-BR")}</h3>
                <h3>Avaliação: {movie.vote_average.toFixed(1)}/10</h3>

                <div className="favorite-row">
                    <button type="button" onClick={() => toggleFavorite(movie)}>
                        {favorite ? "♥ Remover dos Favoritos" : "♡ Adicionar aos Favoritos"}
                    </button>
                </div>

                <div className="descricao">
                    <h4>Sinopse: </h4>
                    <p className="movie-desc">{movie.overview || "Desculpe, a sinopse não está disponível no momento. Tente assistir ao filme para descobrir do que se trata!"}</p>
                </div>

                <div className="comments-section">
                    <h4>Comentários</h4>

                    {user ? (
                        <form className="comment-form" onSubmit={handleAddComment}>
                            <textarea
                                placeholder="O que você achou desse filme?"
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                required
                            />
                            <button type="submit">Comentar</button>
                        </form>
                    ) : (
                        <p className="comment-login-msg">
                            <Link to="/login">Faça login</Link> para deixar um comentário sobre este filme.
                        </p>
                    )}

                    {comments.length === 0 ? (
                        <p className="comment-empty">Ainda não há comentários. Seja o primeiro a comentar!</p>
                    ) : (
                        <div className="comment-list">
                            {comments.map((comment, index) => (
                                <div className="comment-item" key={index}>
                                    <div className="comment-item-header">
                                        <span>{comment.author}</span>
                                        <span>{new Date(comment.date).toLocaleString("pt-BR")}</span>
                                    </div>
                                    <p>{comment.text}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="buttons-container">
                    <Link to="/">
                        <button className="link_button">Voltar para Home</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Movie;
