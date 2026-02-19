// import { createAction } from "redux-actions"
// import type { IAuthStateContext, IUser } from "./context"


// export enum AuthActionEnums {
//     loginPending="LOGIN_PENDING",
//     loginSuccess="LOGIN_SUCCESS",
//     loginError="LOGIN_ERROR",

//     createAccountPending="CREATE_ACCOUNT_PENDING",
//     createAccountSuccess="CREATE_ACCOUNT_SUCCESS",
//     createAccountError="CreateAccountError",

//     logoutPending="LOGOUT_PENDING",
//     logoutSuccess="LOGOUT_SUCCESS",
//     logoutError="LOGOUT_ERROR"
// };

// export const loginPending = createAction<IAuthStateContext>(
//     AuthActionEnums.loginPending,
//     ()=>({
//         isPending:true,
//         isSuccess:false,
//         isError:false
//     })
    
// // );

// // export const loginSuccess = createAction<IAuthStateContext>(
// //     AuthActionEnums.loginSuccess,
// //     (currentUser:IUser)=>({
// //         isPending:false,
// //         isSuccess:true,
// //         isError:false,
// //         currentUser
// //     })

    
// // );