import React from "react";
import { Box, Typography, Button, Grid, Paper } from "@mui/material";
import recipeData from "../data/dummyRecipes"; // Your dummy data

const HeroSection = () => {
  return (
    <>
      {/* Hero Banner Section */}
      <Box
        sx={{
          position: "relative",
          height: "400px",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')", // HD Food Image
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          color: "#fff",
          px: 4,
        }}
      >
        <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ textShadow: "2px 2px 6px rgba(0,0,0,0.6)" }}>
          Healthy Cooking Recipes & the Right Nutrition
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ textShadow: "1px 1px 4px rgba(0,0,0,0.6)" }}>
          Browse Through Over 650,000 Tasty Recipes
        </Typography>
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "green",
            "&:hover": { backgroundColor: "darkgreen" },
          }}
        >
          MORE RECIPES
        </Button>
      </Box>

      {/* Recipe Cards Section */}
      <Box sx={{ p: 4, backgroundColor: "#f5f5f5" }}>
        <Grid container spacing={2}>
          {recipeData.map((recipe) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={recipe.id}>
              <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  style={{ width: "100%", borderRadius: 8 }}
                />
                <Typography variant="h6" mt={1}>
                  {recipe.title}
                </Typography>
                <Typography variant="body2">
                  {recipe.time} • {recipe.servings} Servings • {recipe.calories} Calories
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};

export default HeroSection;
