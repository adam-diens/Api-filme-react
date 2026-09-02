import React from "react";
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import Navbar from "./components/Navbar";
import Home from "./pages/home";
import Movie from "./pages/movie";
import Categories from "./pages/categories";
import CategoryMovies from "./pages/categoryMovies";
import Search from "./pages/search";
import Favorites from "./pages/favorites";
import SharedList from "./pages/sharedList";
import Login from "./pages/login";
import Register from "./pages/register";

const App = () => {
    return (
        <AuthProvider>
            <FavoritesProvider>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/filme/:id" element={<Movie />} />
                    <Route path="/categorias" element={<Categories />} />
                    <Route path="/categoria/:id" element={<CategoryMovies />} />
                    <Route path="/busca" element={<Search />} />
                    <Route path="/favoritos" element={<Favorites />} />
                    <Route path="/lista" element={<SharedList />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/registrar" element={<Register />} />
                </Routes>
            </FavoritesProvider>
        </AuthProvider>
    );
};

export default App;
