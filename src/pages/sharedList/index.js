import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Container, Movie, MovieList, Btn } from "../home/style";

const imagePath = "https://image.tmdb.org/t/p/w500";

function SharedList() {
    const [searchParams] = useSearchParams();
    const ids = (searchParams.get("ids") || "").split(",").filter(Boolean);

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        if (ids.length === 0) {
            setMovies([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        Promise.all(
            ids.map((id) =>
                fetch(
                    `https://api.themoviedb.org/3/movie/${id}?api_key=${KEY}&language=pt-BR`
                )
                    .then((response) => (response.ok ? response.json() : null))
                    .catch(() => null)
            )
        ).then((data) => {
            setMovies(data.filter(Boolean));
            setLoading(false);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams.toString(), KEY]);

    if (loading)
        return (
            <Container>
                <p style={{ textAlign: "center", marginTop: "4rem" }}>
                    Carregando lista compartilhada...
                </p>
            </Container>
        );

    return (
        <Container>
            <h1>Lista de Filmes Compartilhada</h1>

            {movies.length === 0 ? (
                <p style={{ textAlign: "center", fontSize: "1.2rem", marginTop: "4rem" }}>
                    Esta lista está vazia ou não foi encontrada.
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
                                    <span>{movie.title}</span>
                                    <Link to={`/filme/${movie.id}`}>
                                        <Btn>Detalhes</Btn>
                                    </Link>
                                </Movie>
                            )
                    )}
                </MovieList>
            )}
        </Container>
    );
}

export default SharedList;
