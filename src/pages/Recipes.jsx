import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  Rating,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchAllRecipes = async () => {
    try {
      // 1️⃣ Fetch dummy recipes
      const dummyRes = await axios.get(
        "https://dummyjson.com/recipes?limit=100"
      );

      // 2️⃣ Fetch MongoDB recipes
      const mongoRes = await axios.get(
        "http://localhost:5000/recipes"
      );

      // 3️⃣ Normalize MongoDB recipes to match DummyJSON shape
      const mongoRecipes = mongoRes.data.map((r) => ({
        id: r._id, // normalize id
        name: r.title,
        image: r.image || "https://via.placeholder.com/400x300?text=Recipe",
        rating: 4.5,
        instructions: r.instructions || [],
        cookTimeMinutes: r.cookTimeMinutes || 0,
        servings: r.servings || 1,
        caloriesPerServing: r.caloriesPerServing || 0,
        source: "mongo", // optional (useful later)
      }));

      // 4️⃣ Combine both lists
      const combinedRecipes = [
        ...dummyRes.data.recipes,
        ...mongoRecipes,
      ];

      setRecipes(combinedRecipes);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching all recipes:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllRecipes();
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        px: 3,
        pt: 12,
        pb: 5,
      }}
    >
      {loading ? (
        <Box display="flex" justifyContent="center" mt={9}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={4} justifyContent="center">
          {recipes.map((recipe) => (
            <Grid
              item
              key={recipe.id}
              sx={{
                width: {
                  xs: "100%",
                  sm: "45%",
                  md: "28%",
                },
              }}
            >
              <Paper
                elevation={6}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
                sx={{
                  height: "100%",
                  borderTopRightRadius: "25px",
                  borderBottomLeftRadius: "25px",
                  borderTopLeftRadius: 0,
                  borderBottomRightRadius: 0,
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.03)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  },
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#fff",
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderTopRightRadius: "25px",
                      borderTopLeftRadius: 0,
                    }}
                  />
                </Box>

                <Box sx={{ p: 2, flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary"
                    gutterBottom
                    sx={{ textAlign: "center" }}
                  >
                    {recipe.name}
                  </Typography>

                  <Box display="flex" justifyContent="center" mt={-1}>
                    <Rating
                      value={recipe.rating}
                      precision={0.5}
                      readOnly
                      size="small"
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    mt={1}
                    textAlign="center"
                  >
                    {recipe.instructions?.join(", ").substring(0, 60)}...
                  </Typography>

                  <Typography
                    variant="body2"
                    mt={1.5}
                    fontWeight="medium"
                    color="text.secondary"
                    textAlign="center"
                  >
                    ⏱ {recipe.cookTimeMinutes} min • 👨‍🍳 {recipe.servings} servings
                    • 🔥 {recipe.caloriesPerServing} kcal
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Recipes;
