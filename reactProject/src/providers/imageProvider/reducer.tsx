import { handleActions } from "redux-actions";
import { INITIAL_STATE } from "./context";
import type { IRecipeStateContext } from "./context";
import { RecipeActionEnums } from "./actions";

export const RecipeReducer = handleActions<IRecipeStateContext, IRecipeStateContext>({
    // Single Recipe
    [RecipeActionEnums.getRecipePending]: (state, action) => ({
        ...state,
        ...action.payload,
    }),
    [RecipeActionEnums.getRecipeSuccess]: (state, action) => ({
        ...state,
        ...action.payload,
    }),
    [RecipeActionEnums.getRecipeError]: (state, action) => ({
        ...state,
        ...action.payload,
    }),

    // All Recipes
    [RecipeActionEnums.getRecipesPending]: (state, action) => ({
        ...state,
        ...action.payload,
    }),
    [RecipeActionEnums.getRecipesSuccess]: (state, action) => ({
        ...state,
        ...action.payload,
    }),
    [RecipeActionEnums.getRecipesError]: (state, action) => ({
        ...state,
        ...action.payload,
    }),
}, INITIAL_STATE);