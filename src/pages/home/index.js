import { useEffect, useState } from "react";
import {
    Container,
    Movie,
    MovieList,
    Btn,
    Header,
    HeaderContainer,
    SectionTitle,
    Rating,
    CardActions,
} from "./style";
import { Link } from "react-router-dom";
import FavoriteButton from "../../components/FavoriteButton";

const imagePath = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
    if (!movie.poster_path) return null;

    return (
        <Movie>
            <img src={`${imagePath}${movie.poster_path}`} alt={movie.title} />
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
    );
}

function Home() {
    const [movies, setMovies] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [loading, setLoading] = useState(true);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${KEY}&language=pt-BR`)
            .then((response) => response.json())
            .then((data) => {
                setMovies(data.results || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [KEY]);

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${KEY}&language=pt-BR`)
            .then((response) => response.json())
            .then((data) => setTopRated(data.results || []))
            .catch(() => setTopRated([]));
    }, [KEY]);

    if (loading)
        return (
            <Container>
                <p style={{ textAlign: "center", marginTop: "4rem" }}>
                    Buscando filmes para você...
                </p>
            </Container>
        );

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

            <SectionTitle>Populares</SectionTitle>
            <MovieList>
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </MovieList>

            {topRated.length > 0 && (
                <>
                    <SectionTitle>Melhores Avaliados</SectionTitle>
                    <MovieList>
                        {topRated.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </MovieList>
                </>
            )}
        </Container>
    );
}

export default Home;
