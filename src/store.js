import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice"

// Make the cart reducer available to every component through React Redux.
const store = configureStore({
    reducer: {
        cart: cartReducers
    }
});

export default store;
