'use-client'
import { createContext } from "react";

export interface ILogin {
    username: string;
    password: string;
}

export interface IUser {
    fullName: string;
    username: string
}

export interface ICreateAccount {
    fullname: string;
    username: string;
    password: string;
}

export interface IAuthStateContext {
    isPending: boolean;
    isSuccess: boolean;
    isError: boolean;
    currentUser?: IUser;
}

export interface IAuthActionContext {
    login: (payload: ILogin) => void;
    logout: () => void;
    createAccount: (payload: ICreateAccount) => void;
}

export const INITIAL_STATE: IAuthStateContext = {
    isPending: false,
    isSuccess: false,
    isError: false
}

export const AuthStateContext = createContext<IAuthStateContext>(INITIAL_STATE);
export const AuthActionContext = createContext<IAuthActionContext | undefined>(undefined);
