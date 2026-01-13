/*
    Notes: Things I have learned from redux
    Redux has 3 main concepts (Store, Action, Reducers)
    
    Store
        is immutable, i guess like a client side database
    Action
        when a user interacts with the application it creates an action  
*/
import { configureStore } from "@reduxjs/toolkit"; // this is used to allow us create store

export const store = configureStore({
    reducer: {}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;