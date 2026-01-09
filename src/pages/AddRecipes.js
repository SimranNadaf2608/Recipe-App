import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/recipes")
      .then(res => setRecipes(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipes</h1>

      {recipes.length === 0 && <p>No recipes found</p>}

      {recipes.map(recipe => (
        <div key={recipe._id} style={{ marginBottom: "20px" }}>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>

          <Link to={`/recipe/${recipe._id}`}>
            View Details
          </Link>
          

// inside return()
<Link to="/add-recipe">
  <button>Add New Recipe</button>
</Link>

        </div>
      ))}
    </div>
  );
}

export default Recipes;
