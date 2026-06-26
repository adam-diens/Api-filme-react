import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Movie from "./pages/movie";
import Categories from "./pages/categories";
import CategoryMovies from "./pages/categoryMovies";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/filme/:id" element={<Movie />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/categoria/:id" element={<CategoryMovies />} />
        </Routes>
    );
};

export default App;
