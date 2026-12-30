
import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice.js";
import couponReducer from "./couponSlice.js";

const store = configureStore({
  reducer: {
    cart: cartReducers,
    cuponDetails: couponReducer,
  },
});

export default store;
