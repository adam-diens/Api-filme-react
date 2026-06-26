import { useEffect, useState } from "react";
import { Container, Movie, MovieList, Btn, Header, HeaderContainer } from "./style";
import { Link } from "react-router-dom";

function Home() {
    const imagePath = "https://image.tmdb.org/t/p/w500";

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${KEY}&language=pt-BR`)
            .then((response) => response.json())
            .then((data) => {
                setMovies(data.results);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [KEY]);

    if (loading) return <Container><p style={{ textAlign: "center", marginTop: "4rem" }}>Buscando filmes para você...</p></Container>;

    return (
        <Container>
            <Header>
                <HeaderContainer>
                    <h1>Filmes em Destaque</h1>
                    <Link to="/categorias">
                        <Btn style={{ marginTop: 0 }}>Explorar Categorias</Btn>
                    </Link>
                </HeaderContainer>
            </Header>
            <MovieList>
                {movies.map((movie) => {
                    return (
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
                    );
                })}
            </MovieList>
        </Container>
    );
}

export default Home;
