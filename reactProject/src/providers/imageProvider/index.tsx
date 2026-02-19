import { useContext, useReducer } from "react";
import { RecipeActionContext, RecipeStateContext, INITIAL_STATE } from "./context";
import { RecipeReducer } from "./reducer";
import {
    getRecipePending, getRecipeSuccess, getRecipeError,
    getRecipesPending, getRecipesSuccess, getRecipesError,
} from "./actions";
import { getAxiosInstace } from "../../utils/axiosInstance";

const BASE_URL = "https://dummyjson.com/recipes";

export const RecipeProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(RecipeReducer, INITIAL_STATE);
    const instance = getAxiosInstace();

    const getRecipe = async (id: number) => {
        dispatch(getRecipePending());
        await instance.get(`${BASE_URL}/${id}`)
            .then((response) => {
                console.log(response.data);
                dispatch(getRecipeSuccess(response.data));
            })
            .catch((error) => {
                console.error(error);
                dispatch(getRecipeError());
            });
    };

    // Fetch all recipes
    const getRecipes = async () => {
        dispatch(getRecipesPending());
        await instance.get(BASE_URL)
            .then((response) => {
                dispatch(getRecipesSuccess(response.data.recipes));
            })
            .catch((error) => {
                console.error(error);
                dispatch(getRecipesError());
            });
    };

    return (
        <RecipeStateContext.Provider value={state}>
            <RecipeActionContext.Provider value={{ getRecipe, getRecipes }}>
                {children}
            </RecipeActionContext.Provider>
        </RecipeStateContext.Provider>
    );
};

// Custom hook to access recipe state
export const useRecipeState = () => {
    const context = useContext(RecipeStateContext);
    if (!context) {
        throw new Error("useRecipeState must be used within a RecipeProvider");
    }
    return context;
};

// Custom hook to access recipe actions
export const useRecipeActions = () => {
    const context = useContext(RecipeActionContext);
    if (!context) {
        throw new Error("useRecipeActions must be used within a RecipeProvider");
    }
    return context;
};

