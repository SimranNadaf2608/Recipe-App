// App.js
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Aboutus from "./pages/Aboutus";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import AddRecipe from "./pages/AddRecipe";


import { EmailContext } from "./context/EmailContext";

function App() {
  const [email, setEmail] = useState("");

  return (
    <EmailContext.Provider value={{ email, setEmail }}>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-recipe" element={<AddRecipe />} />

        </Routes>

        <Footer />
      </BrowserRouter>
    </EmailContext.Provider>
  );
}

export default App;
