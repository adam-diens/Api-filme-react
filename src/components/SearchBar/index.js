import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchContainer, Input, ResultsDropdown, ResultItem, ResultImg } from "./style";

const imagePath = "https://image.tmdb.org/t/p/w92";

function SearchBar() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const KEY = process.env.REACT_APP_KEY;
    const navigate = useNavigate();
    const containerRef = useRef(null);

    // Busca reativa: dispara automaticamente 400ms após o usuário parar de digitar
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const timeoutId = setTimeout(() => {
            fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${KEY}&language=pt-BR&query=${encodeURIComponent(
                    query
                )}`
            )
                .then((response) => response.json())
                .then((data) => {
                    setResults((data.results || []).slice(0, 6));
                    setShowResults(true);
                })
                .catch(() => setResults([]));
        }, 400);

        return () => clearTimeout(timeoutId);
    }, [query, KEY]);

    // Fecha o dropdown ao clicar fora dele
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const goToMovie = (movieId) => {
        setShowResults(false);
        setQuery("");
        navigate(`/filme/${movieId}`);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            setShowResults(false);
            navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
        }
    };

    return (
        <SearchContainer ref={containerRef}>
            <form onSubmit={handleSubmit}>
                <Input
                    type="search"
                    placeholder="Buscar filmes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => results.length > 0 && setShowResults(true)}
                />
            </form>

            {showResults && results.length > 0 && (
                <ResultsDropdown>
                    {results.map((movie) => (
                        <ResultItem key={movie.id} onClick={() => goToMovie(movie.id)}>
                            {movie.poster_path && (
                                <ResultImg
                                    src={`${imagePath}${movie.poster_path}`}
                                    alt={movie.title}
                                />
                            )}
                            <span>{movie.title}</span>
                        </ResultItem>
                    ))}
                </ResultsDropdown>
            )}
        </SearchContainer>
    );
}

export default SearchBar;
