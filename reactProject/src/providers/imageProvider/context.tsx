import { createContext } from "react";

export interface IRecipe {
    id: number;
    name: string;
    ingredients: string[];
    instructions: string[];
    image: string;
    rating: number;
}

export interface IRecipeStateContext {
    isPending: boolean;
    isSuccess: boolean;
    isError: boolean;
    recipe?: IRecipe;
    recipes?: IRecipe[];
}

export interface IRecipeActionContext {
    getRecipe: (id: number) => void;
    getRecipes:()=> void;
}

export const INITIAL_STATE: IRecipeStateContext = {
    isPending: false,
    isSuccess: false,
    isError: false,
};

export const INITIAL_ACTION_STATE: IRecipeActionContext = {
    getRecipe: () => {},
    getRecipes() {
        
    },
};

export const RecipeStateContext = createContext<IRecipeStateContext>(INITIAL_STATE);
export const RecipeActionContext =   createContext<IRecipeActionContext | undefined >(undefined);
