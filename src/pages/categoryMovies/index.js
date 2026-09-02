import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Movie, MovieList, Btn, Rating, CardActions } from "../home/style";
import { getDisplayCategoryName } from "../../utils/categoryMap";
import FavoriteButton from "../../components/FavoriteButton";

const imagePath = "https://image.tmdb.org/t/p/w500";

function CategoryMovies() {
    const { id } = useParams();

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categoryName, setCategoryName] = useState("");
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        // Busca o nome da categoria
        fetch(
            `https://api.themoviedb.org/3/genre/movie/list?api_key=${KEY}&language=pt-BR`
        )
            .then((response) => response.json())
            .then((data) => {
                const category = data.genres.find((g) => g.id === parseInt(id));
                setCategoryName(getDisplayCategoryName(parseInt(id), category?.name || "Categoria"));
            });

        // Busca os filmes do gênero
        fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${KEY}&language=pt-BR&with_genres=${id}&sort_by=popularity.desc`
        )
            .then((response) => {
                if (!response.ok) throw new Error("Erro ao carregar filmes");
                return response.json();
            })
            .then((data) => {
                setMovies(data.results || []);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [id, KEY]);

    if (loading) return <Container><p style={{ textAlign: "center", marginTop: "4rem" }}>Buscando filmes dessa categoria...</p></Container>;
    if (error) return <Container><p style={{ textAlign: "center", marginTop: "4rem", color: "red" }}>Desculpe, não conseguimos carregar os filmes. Tente novamente.</p></Container>;

    return (
        <Container>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
                <h1>{categoryName}</h1>
                <Link to="/categorias">
                    <Btn style={{ marginTop: 0 }}>Voltar às Categorias</Btn>
                </Link>
            </div>

            {movies.length === 0 ? (
                <p style={{ textAlign: "center", fontSize: "1.2rem", marginTop: "4rem" }}>Nenhum filme encontrado nesta categoria. Tente outra!</p>
            ) : (
                <MovieList>
                    {movies.map((movie) => (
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
                    ))}
                </MovieList>
            )}
        </Container>
    );
}

export default CategoryMovies;
