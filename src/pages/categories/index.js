import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, CategoryList, CategoryCard, CategoryTitle } from "./style";
import { getDisplayCategoryName } from "../../utils/categoryMap";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        fetch(
            `https://api.themoviedb.org/3/genre/movie/list?api_key=${KEY}&language=pt-BR`
        )
            .then((response) => {
                if (!response.ok) throw new Error("Erro ao carregar categorias");
                return response.json();
            })
            .then((data) => {
                setCategories(data.genres);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [KEY]);

    if (loading) return <Container><p style={{ textAlign: "center", marginTop: "4rem" }}>Buscando categorias disponíveis...</p></Container>;
    if (error) return <Container><p style={{ textAlign: "center", marginTop: "4rem", color: "red" }}>Desculpe, não conseguimos carregar as categorias. Tente novamente.</p></Container>;

    return (
        <Container>
            <h1>Categorias de Filmes</h1>
            <CategoryList>
                {categories.map((category) => (
                    <Link key={category.id} to={`/categoria/${category.id}`}>
                        <CategoryCard>
                            <CategoryTitle>{getDisplayCategoryName(category.id, category.name)}</CategoryTitle>
                        </CategoryCard>
                    </Link>
                ))}
            </CategoryList>
        </Container>
    );
}

export default Categories;
