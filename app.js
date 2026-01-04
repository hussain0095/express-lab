const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/recipesDB")
  .then(() => console.log("Connected to database!"))
  .catch(() => console.log("Connection failed."));


const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ingredients: { type: [String] },
  instructions: { type: String },
  prepTime: { type: Number },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Easy",
  },
});

const Recipe = mongoose.model("Recipe", recipeSchema);


module.exports = Recipe;


async function createRecipe(newRecipe) {
  try {
    const createdRecipe = await Recipe.create(newRecipe);
    console.log(createdRecipe);
    return createdRecipe;
  } catch (err) {
    console.log("Failed to create recipe.");
  }
}

async function getAllRecipes() {
  try {
    const recipes = await Recipe.find();
    console.log(recipes);

    // BONUS format
    recipes.forEach((r) => {
      console.log(
        `${r.name} is an ${r.difficulty} recipe and takes ${r.prepTime} minutes to prepare`
      );
    });

    return recipes;
  } catch (err) {
    console.log("Failed to get recipes.");
  }
}

async function updateRecipe(recipeId, newRecipeData) {
  try {
    const updated = await Recipe.findByIdAndUpdate(recipeId, newRecipeData, {
      new: true,
    });
    console.log(updated);
    return updated;
  } catch (err) {
    console.log("Failed to update recipe.");
  }
}

async function deleteRecipe(recipeId) {
  try {
    await Recipe.findByIdAndDelete(recipeId);
    console.log("Recipe successfully deleted.");
  } catch (err) {
    console.log("Failed to delete recipe.");
  }
}

async function getRecipeById(id) {
  try {
    const recipe = await Recipe.findById(id);
    if (recipe) {
      console.log(recipe);
      return recipe;
    } else {
      console.log("No recipe with this ID exists.");
      return null;
    }
  } catch (err) {
    console.log("No recipe with this ID exists.");
    return null;
  }
}


const newRecipe = {
  name: "Um Ali",
  ingredients: ["Puff Pastry", "Milk"],
  instructions: "bake at 180C",
  prepTime: 120,
  difficulty: "Medium",
};

(async () => {
  const created = await createRecipe(newRecipe);

  await getAllRecipes();


})();
