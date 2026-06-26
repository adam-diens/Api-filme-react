import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import "./styles.css";

const Movie = () => {
    const { id } = useParams();
    const imagePath = "https://image.tmdb.org/t/p/w500";

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const KEY = process.env.REACT_APP_KEY;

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

    if (loading) return <div className="status-msg">Carregando detalhes do filme...</div>;
    if (error || !movie) return <div className="status-msg">Desculpe, não conseguimos encontrar este filme. {error}</div>;

    return (
        <div>
            <nav>
                <h1>Detalhes do Filme</h1>
            </nav>
            <img
                className="img_movie"
                src={`${imagePath}${movie.poster_path}`}
                alt={movie.title}
            />
            <div className="container">
                <h1>{movie.title}</h1>
                <h3>Data de lançamento: {new Date(movie.release_date).toLocaleDateString("pt-BR")}</h3>
                <h3>Avaliação: {movie.vote_average.toFixed(1)}/10</h3>
                <div className="descricao">
                    <h4>Sinopse: </h4>
                    <p className="movie-desc">{movie.overview || "Desculpe, a sinopse não está disponível no momento. Tente assistir ao filme para descobrir do que se trata!"}</p>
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
