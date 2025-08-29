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

  const fetchRecipe = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/recipes/${id}`);
      setRecipe(res.data);
    } catch (err) {
      console.error("Error fetching recipe:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/comments?limit=10");
      const transformed = res.data.comments.map((c) => ({
        name: c.user.username,
        comment: c.body,
        date: "June 2025", // Replace with dynamic date if needed
        rating: Math.floor(Math.random() * 3) + 3, // Random 3-5 stars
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
          Recipe not found.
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
          <Typography variant="subtitle1" fontWeight="bold">
            ⏱ Cook Time
          </Typography>
          <Typography variant="body1">
            {recipe.cookTimeMinutes} minutes
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle1" fontWeight="bold">
            🔥 Calories/Serving
          </Typography>
          <Typography variant="body1">
            {recipe.caloriesPerServing} kcal
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle1" fontWeight="bold">
            👨‍🍳 Servings
          </Typography>
          <Typography variant="body1">{recipe.servings}</Typography>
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
      <ol style={{ paddingLeft: "1.2rem" }}>
        {recipe.instructions.map((step, i) => (
          <li key={i}>
            <Typography variant="body1" mt={1}>
              {step}
            </Typography>
          </li>
        ))}
      </ol>

      <Divider sx={{ my: 4 }} />

      {/* Reviews */}
      <Typography variant="h4" gutterBottom>
        Reviews
      </Typography>

      <Typography variant="h5" gutterBottom>
        Audience Rating Summary
      </Typography>

      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={9}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;
            const percent = (count / reviews.length) * 100;
            return (
              <Box key={star} display="flex" alignItems="center" mb={1}>
                <Typography sx={{ width: 20 }}>{star}</Typography>
                <Box
                  sx={{
                    width: "180px",
                    height: 10,
                    backgroundColor: "#ddd",
                    borderRadius: 4,
                    mx: 1,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${percent}%`,
                      height: "100%",
                      backgroundColor: "#fbc02d",
                    }}
                  />
                </Box>
              </Box>
            );
          })}
        </Grid>

        <Grid item xs={12} sm={3} textAlign="center">
          <Typography variant="h3" fontWeight="bold">
            {recipe.rating.toFixed(1)}
          </Typography>
          <Rating value={recipe.rating} precision={0.1} readOnly />
          <Typography variant="body2" color="text.secondary">
            {recipe.reviewCount} ratings
          </Typography>
        </Grid>
      </Grid>

      {/* Real Review List */}
      <Box mt={4}>
        <Typography variant="h5" gutterBottom>
          What people are saying
        </Typography>

        {reviewsToShow.map((review, index) => (
          <Paper
            key={index}
            sx={{
              p: 2,
              my: 2,
              borderRadius: 2,
              backgroundColor: "#f9f9f9",
            }}
          >
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography fontWeight="bold">{review.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {review.date}
              </Typography>
            </Box>
            <Rating value={review.rating} readOnly size="small" />
            <Typography mt={1}>{review.comment}</Typography>
          </Paper>
        ))}

        {!showAllReviews && reviews.length > 3 && (
          <Button
            variant="outlined"
            onClick={() => setShowAllReviews(true)}
            sx={{ mt: 2 }}
          >
            Load More Reviews
          </Button>
        )}
      </Box>

      <Typography variant="body2" color="text.secondary" mt={4}>
        Tags: {recipe.tags?.join(", ")}
      </Typography>
    </Box>
  );
};

export default RecipeDetail;
