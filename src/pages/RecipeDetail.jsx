import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Grid,
  Divider,
  Rating,
  Paper,
  Button,
} from "@mui/material";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);

  // 🔹 Fetch recipe (MongoDB first → DummyJSON fallback)
  const fetchRecipe = async () => {
    try {
      // Try MongoDB
      const mongoRes = await axios.get(
        `http://localhost:5000/recipes/${id}`
      );

      setRecipe({
        id: mongoRes.data._id,
        name: mongoRes.data.title,
        image:
          mongoRes.data.image ||
          "https://via.placeholder.com/800x400?text=Recipe",
        cuisine: mongoRes.data.cuisine || "Homemade",
        mealType: mongoRes.data.mealType || [],
        cookTimeMinutes: mongoRes.data.cookTimeMinutes || 0,
        caloriesPerServing: mongoRes.data.caloriesPerServing || 0,
        servings: mongoRes.data.servings || 1,
        ingredients: mongoRes.data.ingredients || [],
        instructions: mongoRes.data.instructions || [],
        rating: 4.5,
        reviewCount: 10,
        tags: ["User Added"],
        source: "mongo",
      });
    } catch (mongoError) {
      try {
        // Fallback to DummyJSON
        const dummyRes = await axios.get(
          `https://dummyjson.com/recipes/${id}`
        );
        setRecipe(dummyRes.data);
      } catch (dummyError) {
        console.error("Recipe not found");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Dummy reviews (same for both)
  const fetchReviews = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/comments?limit=10");
      const transformed = res.data.comments.map((c) => ({
        name: c.user.username,
        comment: c.body,
        date: "June 2025",
        rating: Math.floor(Math.random() * 3) + 3,
      }));
      setReviews(transformed);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  useEffect(() => {
    fetchRecipe();
    fetchReviews();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={9}>
        <CircularProgress />
      </Box>
    );
  }

  if (!recipe) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h6" color="error">
          Recipe not found
        </Typography>
      </Box>
    );
  }

  const reviewsToShow = showAllReviews ? reviews : reviews.slice(0, 3);

  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", px: 3, py: 6, pt: 10 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        {recipe.name}
      </Typography>

      <img
        src={recipe.image}
        alt={recipe.name}
        style={{
          width: "100%",
          maxHeight: "400px",
          objectFit: "cover",
          borderRadius: "12px",
        }}
      />

      <Typography variant="h6" color="text.secondary" mt={2}>
        {recipe.cuisine} | {recipe.mealType?.join(", ")}
      </Typography>

      <Grid container spacing={2} mt={3}>
        <Grid item xs={12} sm={4}>
          <Typography fontWeight="bold">⏱ Cook Time</Typography>
          <Typography>{recipe.cookTimeMinutes} minutes</Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography fontWeight="bold">🔥 Calories / Serving</Typography>
          <Typography>{recipe.caloriesPerServing} kcal</Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography fontWeight="bold">👨‍🍳 Servings</Typography>
          <Typography>{recipe.servings}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h5" gutterBottom>
        🧂 Ingredients
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={1} mb={3}>
        {recipe.ingredients.map((ing, i) => (
          <Chip key={i} label={ing} variant="outlined" />
        ))}
      </Box>

      <Typography variant="h5" gutterBottom>
        📋 Instructions
      </Typography>
      <ol>
        {recipe.instructions.map((step, i) => (
          <li key={i}>
            <Typography mt={1}>{step}</Typography>
          </li>
        ))}
      </ol>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h4" gutterBottom>
        Reviews
      </Typography>

      {reviewsToShow.map((review, index) => (
        <Paper key={index} sx={{ p: 2, my: 2 }}>
          <Typography fontWeight="bold">{review.name}</Typography>
          <Rating value={review.rating} readOnly size="small" />
          <Typography mt={1}>{review.comment}</Typography>
        </Paper>
      ))}

      {!showAllReviews && reviews.length > 3 && (
        <Button onClick={() => setShowAllReviews(true)}>
          Load More Reviews
        </Button>
      )}

      <Typography variant="body2" color="text.secondary" mt={4}>
        Tags: {recipe.tags?.join(", ")}
      </Typography>
    </Box>
  );
};

export default RecipeDetail;
