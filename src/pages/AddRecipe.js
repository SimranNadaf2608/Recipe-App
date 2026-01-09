import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Divider
} from "@mui/material";

function AddRecipe() {
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState({
    title: "",
    cuisine: "",
    mealType: "",
    cookTimeMinutes: "",
    caloriesPerServing: "",
    servings: "",
    ingredients: "",
    instructions: "",
    image: "" // ✅ image added
  });

  const handleChange = (e) => {
    setRecipe({ ...recipe, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...recipe,
      mealType: recipe.mealType.split(",").map(m => m.trim()),
      ingredients: recipe.ingredients.split(",").map(i => i.trim()),
      instructions: recipe.instructions.split("\n").map(s => s.trim())
    };

    try {
      await axios.post("http://localhost:5000/recipes", payload);
      navigate("/recipes");
    } catch (err) {
      console.error(err);
      alert("Failed to add recipe");
    }
  };

  return (
    <Box maxWidth="800px" mx="auto" p={3}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        🍽 Add New Recipe
      </Typography>

      <Typography variant="h6" color="text.secondary" mb={3}>
        Fill in the details to publish your recipe
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Recipe Title"
              name="title"
              fullWidth
              required
              value={recipe.title}
              onChange={handleChange}
            />
          </Grid>

          {/* ✅ IMAGE URL */}
          <Grid item xs={12}>
            <TextField
              label="Image URL"
              name="image"
              fullWidth
              value={recipe.image}
              onChange={handleChange}
              placeholder="https://example.com/recipe.jpg"
            />
          </Grid>

          {/* ✅ IMAGE PREVIEW */}
          {recipe.image && (
            <Grid item xs={12}>
              <Box
                component="img"
                src={recipe.image}
                alt="Recipe Preview"
                sx={{
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "cover",
                  borderRadius: 2,
                  border: "1px solid #ddd"
                }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/800x300?text=Invalid+Image+URL";
                }}
              />
            </Grid>
          )}

          <Grid item xs={12} sm={6}>
            <TextField
              label="Cuisine"
              name="cuisine"
              fullWidth
              value={recipe.cuisine}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Meal Type (comma separated)"
              name="mealType"
              fullWidth
              value={recipe.mealType}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="⏱ Cook Time (minutes)"
              name="cookTimeMinutes"
              type="number"
              fullWidth
              value={recipe.cookTimeMinutes}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="🔥 Calories / Serving"
              name="caloriesPerServing"
              type="number"
              fullWidth
              value={recipe.caloriesPerServing}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="👨‍🍳 Servings"
              name="servings"
              type="number"
              fullWidth
              value={recipe.servings}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" gutterBottom>
          🧂 Ingredients
        </Typography>

        <TextField
          label="Ingredients (comma separated)"
          name="ingredients"
          multiline
          rows={3}
          fullWidth
          value={recipe.ingredients}
          onChange={handleChange}
        />

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" gutterBottom>
          📋 Instructions
        </Typography>

        <TextField
          label="Instructions (one step per line)"
          name="instructions"
          multiline
          rows={5}
          fullWidth
          value={recipe.instructions}
          onChange={handleChange}
        />

        <Box mt={4} textAlign="right">
          <Button
            type="submit"
            variant="contained"
            size="large"
          >
            Add Recipe
          </Button>
        </Box>
      </form>
    </Box>
  );
}

export default AddRecipe;
