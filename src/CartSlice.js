
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            const item = state.find(
                (product) => product.id === action.payload.id
            );

            if (item) {
                item.quantity += 1;
            } else {
                state.push({ ...action.payload, quantity: 1 });
            }
        },

        increment: (state, action) => {
            const item = state.find(
                (product) => product.id === action.payload
            );

            if (item) {
                item.quantity += 1;
            }
        },

        decrement: (state, action) => {
            const item = state.find(
                (product) => product.id === action.payload
            );

            if (item) {
                item.quantity -= 1;

                if (item.quantity === 0) {
                    return state.filter(
                        (product) => product.id !== action.payload
                    );
                }
            }
        }
    }
});

export const { addToCart, increment, decrement } = cartSlice.actions;

export default cartSlice.reducer;
