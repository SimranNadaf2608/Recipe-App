import React from "react";
import { Box, Typography, Button, Grid, Paper } from "@mui/material";
import recipeData from "../data/dummyRecipes"; // Create dummy data file

const HeroSection = () => {
  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f5f5" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Healthy Cooking Recipes and the right Nutrition.
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Browse Through Over 650,000 Tasty Recipes.
      </Typography>
      <Button variant="contained" sx={{ mt: 2, backgroundColor: "green" }}>
        MORE RECIPES
      </Button>

      <Grid container spacing={2} sx={{ mt: 4 }}>
        {recipeData.map((recipe) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={recipe.id}>
            <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
              <img src={recipe.image} alt={recipe.title} style={{ width: "100%", borderRadius: 8 }} />
              <Typography variant="h6" mt={1}>
                {recipe.title}
              </Typography>
              <Typography variant="body2">{recipe.time} • {recipe.servings} Servings • {recipe.calories} Calories</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HeroSection;
