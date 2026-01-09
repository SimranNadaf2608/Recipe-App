const mongoose = require("mongoose");

// structure of recipe data
const recipeSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  cuisine: String,
  mealType: [String],
  cookTimeMinutes: Number,
  caloriesPerServing: Number,
  servings: Number,
  ingredients: [String],
  instructions: [String],
});

// create model
module.exports = mongoose.model("Recipe", recipeSchema);




