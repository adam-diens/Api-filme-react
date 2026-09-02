import { useFavorites } from "../../context/FavoritesContext";
import { HeartBtn } from "./style";

function FavoriteButton({ movie }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const active = isFavorite(movie.id);

    return (
        <HeartBtn
            type="button"
            $active={active}
            title={active ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(movie);
            }}
        >
            {active ? "♥" : "♡"}
        </HeartBtn>
    );
}

export default FavoriteButton;
