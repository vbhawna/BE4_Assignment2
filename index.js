const express = require("express");
const app = express();

const { initializeDatabase } = require("./db/db.connect");
const Recipe = require("./models/recipe.models");
require("dotenv").config();

app.use(express.json());

initializeDatabase();

// 3. Create an API with route "/recipes" to create a new recipe in the recipes database. Make sure to handle errors properly. 
// Test your API with Postman. Add the following recipe:

async function createNewRecipe(newRecipe) {
    try {
        const recipe = new Recipe(newRecipe);
        const savedRecipe = await recipe.save();
        return savedRecipe;
    } catch(error) {
        console.log(error);
    }
}

app.post("/recipes", async (req, res) => {
    try {
        const savedRecipe = await createNewRecipe(req.body);
        res.status(200).json(savedRecipe);
    } catch(error) {
        res.status(500).json({ error: "Failed to Save Recipe." });
    }
});

// 6. Create an API to get all the recipes in the database as a response. Make sure to handle errors properly.

async function readAllRecipes() {
    try {
        const allRecipes = await Recipe.find();
        return allRecipes;
    } catch(error) {
        console.log(error);
    }
}

app.get("/recipes", async (req, res) => {
    try {
        const recipes = await readAllRecipes();
        if(recipes.length != 0) {
            res.status(200).json(recipes);
        } else {
            res.status(404).json({ error: "No recipes found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch Recipes." });
    }
});

// 7. Create an API to get a recipe's details by its title. Make sure to handle errors properly.

async function readRecipeByTitle(recipeTitle) {
    try {
        const recipeByTitle = await Recipe.findOne({ title: recipeTitle });
        return recipeByTitle;
    } catch(error) {
        console.log(error);
    }
}

app.get("/recipes/:recipeTitle", async (req, res) => {
    try {
        const recipe = await readRecipeByTitle(req.params.recipeTitle);
        if(!recipe) {
            res.status(404).json({ error: "Recipe not found." });
        } else {
            res.status(200).json(recipe);
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch recipe by Title." });
    }
});

// 8. Create an API to get details of all the recipes by an author. Make sure to handle errors properly.

async function readRecipesByAuthor(recipeAuthor) {
    try {
        const recipesByAuthor = await Recipe.find({ author: recipeAuthor });
        return recipesByAuthor;
    } catch(error) {
        console.log(error);
    }
}

app.get("/recipes/author/:recipesAuthor", async (req, res) => {
    try {
        const recipes = await readRecipesByAuthor(req.params.recipesAuthor);
        if(recipes.length != 0) {
            res.status(200).json(recipes);
        } else {
            res.status(404).json({ error: "No recipes found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch recipes by Author." });
    }
});

// 9. Create an API to get all the recipes that are of "Easy" difficulty level.
async function readAllEasyRecipes(recipeDifficulty){
    try {
        const allEasyRecipes = await Recipe.find( { difficulty: recipeDifficulty });
        return allEasyRecipes;
    } catch(error) {
        console.log(error);
    }
}

app.get("/recipes/difficulty/:recipeDifficuly", async (req, res) => {
    try {
        const recipes = await readAllEasyRecipes(req.params.recipeDifficuly);
        if(recipes.length != 0) {
            res.status(200).json(recipes);
        } else {
            res.status(404).json({ error: "No recipes found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to fetch the Recipes by difficulty level." });
    }
})

// 10. Create an API to update a recipe's difficulty level with the help of its id. Update the difficulty of "Spaghetti Carbonara" 
// from "Intermediate" to "Easy". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.

async function updateRecipeById(recipeId, dataToUpdate) {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, { returnDocument: "after" });
        return updatedRecipe;
    } catch(error) {
        console.log(error);
    }
}

app.post("/recipes/:recipeId", async (req, res) => {
    try {
        const updatedRecipe = await updateRecipeById(req.params.recipeId, req.body);

        if(updatedRecipe) {
            res.status(200).json({ message: "Recipe updated successfully.", recipe: updatedRecipe });
        } else {
            res.status(404).json({ error: "Recipe not found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to update recipe." });
    }
});

// 11. Create an API to update a recipe's prep time and cook time with the help of its title. Update the details of the recipe 
// "Chicken Tikka Masala". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.

// Updated recipe data: { "prepTime": 40, "cookTime": 45 }

async function updateRecipeByTitle(recipeTitle, dataToUpdate) {
    try {
        const updatedRecipe = await Recipe.findOneAndUpdate({ title: recipeTitle }, dataToUpdate, { returnDocument: "after" });
        return updatedRecipe;
    } catch(error) {
        console.log(error);
    }
}

app.post("/recipes/title/:recipeTitle", async (req, res) => {
    try {
        const updatedRecipe = await updateRecipeByTitle(req.params.recipeTitle, req.body);
        if(updatedRecipe) {
            res.status(200).json({ message: "Recipe updated successfully.", recipe: updatedRecipe });
        } else {
            res.status(404).json({ error: "Recipe not found." });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to update Recipe by Title." });
    }
});

// 12. Create an API to delete a recipe with the help of a recipe id. 
// Send an error message "Recipe not found" if the recipe does not exist. Make sure to handle errors properly.

async function deleteRecipeById(recipeId) {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);
        return deletedRecipe;
    } catch(error) {
        console.log(error);
    }
}

app.delete("/recipes/:recipeId", async (req, res) => {
    try {
        const deletedRecipe = await deleteRecipeById(req.params.recipeId);
        if(deletedRecipe) {
            res.status(200).json({ message: "Recipe deleted successfully.", recipe: deletedRecipe });
        } else {
            res.status(404).json({ error: "Recipe not found." });
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to delete Recipe. " });
    }
});

const port = process.env.PORT;
app.listen(port, () => {
    console.log("Server is running on the port: ", port);
});