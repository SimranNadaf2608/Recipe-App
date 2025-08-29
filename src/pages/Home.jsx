import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRecipes = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/recipes?limit=9");
      setRecipes(res.data.recipes);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const infoFeatures = [
    {
      id: 1,
      title: "Diverse Recipe Collection",
      subtitle: "Ullamcorper primis, nam pretium suspendisse neque",
    },
    {
      id: 2,
      title: "Step-by-Step Cooking Guides",
      subtitle: "Ullamcorper primis, nam pretium suspendisse neque",
    },
    {
      id: 3,
      title: "Culinary Inspiration",
      subtitle: "Ullamcorper primis, nam pretium suspendisse neque",
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          height: "500px",
          backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Eldcub4rZ0HVkwv7NXNn3a3NR1JiZ1y1yA&s')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          px: 2,
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          Healthy Cooking Recipes
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          Browse Through Over 650,000 Tasty Recipes.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/recipes")}
          sx={{ mt: 3, backgroundColor: "green", color: "white" }}
        >
          MORE RECIPES
        </Button>
      </Box>

      {/* Recipe Grid Section */}
      <Box sx={{ width: "calc(100% - 4cm)", mx: "auto", mt: 6, pb: 6 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" mt={6}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={6} justifyContent="center">
            {recipes.map((recipe) => (
              <Grid
                item
                key={recipe.id}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "45%",
                    md: "30%",
                  },
                }}
              >
                <Box
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                  sx={{ cursor: "pointer" }}
                >
                  <Paper
                    elevation={3}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      height: "100%",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "scale(1.03)",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                      },
                    }}
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      style={{
                        width: "100%",
                        height: "200px",
                        borderRadius: 8,
                        objectFit: "cover",
                      }}
                    />
                    <Typography variant="h6" mt={2}>
                      {recipe.name}
                    </Typography>
                    <Typography variant="body2" mt={1}>
                      {recipe.instructions?.join(", ").substring(0, 60)}...
                    </Typography>
                    <Typography variant="body2" display="block" mt={1}>
                      ⏱ {recipe.cookTimeMinutes} min • 👨‍🍳 {recipe.servings} Servings • 🔥{" "}
                      {recipe.caloriesPerServing} kcal
                    </Typography>
                  </Paper>
                </Box>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Info Cards Section */}
      <Box sx={{ backgroundColor: "#4B4453", py: 6, px: 2, marginLeft:2, marginRight:2, borderRadius:2 }}>
        <Grid container spacing={4} justifyContent="center">
          {infoFeatures.map((feature) => (
            <Grid item xs={12} sm={6} md={4} key={feature.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  textAlign: "left",
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#e0e0e0",
                    width: 40,
                    height: 60,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    borderRadius: 2,
                    fontSize: "1.1rem",
                  }}
                >
                  {feature.id}
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.subtitle}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;
