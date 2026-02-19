//@ts-nocheck
import { createAction } from "redux-actions";
import type { IRecipe, IRecipeStateContext } from "./context";

export enum RecipeActionEnums {
    getRecipePending = "GET_RECIPE_PENDING",
    getRecipeSuccess = "GET_RECIPE_SUCCESS",
    getRecipeError = "GET_RECIPE_ERROR",

    getRecipesPending = "GET_RECIPES_PENDING",
    getRecipesSuccess = "GET_RECIPES_SUCCESS",
    getRecipesError = "GET_RECIPES_ERROR",
}

// Get Single Recipe Actions
export const getRecipePending = createAction<IRecipeStateContext>(
    RecipeActionEnums.getRecipePending,
    () => ({ isPending: true, isSuccess: false, isError: false })
);

export const getRecipeSuccess = createAction<IRecipeStateContext, IRecipe>(
    RecipeActionEnums.getRecipeSuccess,
    (recipe: IRecipe) => ({
        isPending: false,
        isSuccess: true,
        isError: false,
        recipe,
    })
);

export const getRecipeError = createAction<IRecipeStateContext>(
    RecipeActionEnums.getRecipeError,
    () => ({ isPending: false, isSuccess: false, isError: true })
);

// Get All Recipes Actions
export const getRecipesPending = createAction<IRecipeStateContext>(
    RecipeActionEnums.getRecipesPending,
    () => ({ isPending: true, isSuccess: false, isError: false })
);

export const getRecipesSuccess = createAction<IRecipeStateContext, IRecipe[]>(
    RecipeActionEnums.getRecipesSuccess,
    (recipes: IRecipe[]) => ({
        isPending: false,
        isSuccess: true,
        isError: false,
        recipes,
    })
);

export const getRecipesError = createAction<IRecipeStateContext>(
    RecipeActionEnums.getRecipesError,
    () => ({ isPending: false, isSuccess: false, isError: true })
);