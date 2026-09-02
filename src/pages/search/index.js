import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Container, Movie, MovieList, Btn, Rating, CardActions } from "../home/style";
import FavoriteButton from "../../components/FavoriteButton";

const imagePath = "https://image.tmdb.org/t/p/w500";

function Search() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        if (!query.trim()) {
            setMovies([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        fetch(
            `https://api.themoviedb.org/3/search/movie?api_key=${KEY}&language=pt-BR&query=${encodeURIComponent(
                query
            )}`
        )
            .then((response) => response.json())
            .then((data) => {
                setMovies(data.results || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [query, KEY]);

    if (loading)
        return (
            <Container>
                <p style={{ textAlign: "center", marginTop: "4rem" }}>
                    Buscando "{query}"...
                </p>
            </Container>
        );

    return (
        <Container>
            <h1>Resultados para "{query}"</h1>

            {movies.length === 0 ? (
                <p style={{ textAlign: "center", fontSize: "1.2rem", marginTop: "4rem" }}>
                    Nenhum filme encontrado para essa busca.
                </p>
            ) : (
                <MovieList style={{ marginTop: "2rem" }}>
                    {movies.map(
                        (movie) =>
                            movie.poster_path && (
                                <Movie key={movie.id}>
                                    <img
                                        src={`${imagePath}${movie.poster_path}`}
                                        alt={movie.title}
                                    />
                                    {typeof movie.vote_average === "number" && (
                                        <Rating>★ {movie.vote_average.toFixed(1)}</Rating>
                                    )}
                                    <span>{movie.title}</span>
                                    <CardActions>
                                        <Link to={`/filme/${movie.id}`}>
                                            <Btn>Detalhes</Btn>
                                        </Link>
                                        <FavoriteButton movie={movie} />
                                    </CardActions>
                                </Movie>
                            )
                    )}
                </MovieList>
            )}
        </Container>
    );
}

export default Search;
