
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
            const itemIndex = state.findIndex(
                (product) => product.id === action.payload
            );

            if (itemIndex === -1) {
                return;
            }

            if (state[itemIndex].quantity <= 1) {
                state.splice(itemIndex, 1);
            } else {
                state[itemIndex].quantity -= 1;
            }
        },

        removeFromCart: (state, action) => {
            const itemIndex = state.findIndex(
                (product) => product.id === action.payload
            );

            if (itemIndex !== -1) {
                state.splice(itemIndex, 1);
            }
        }
    }
});

export const {
    addToCart,
    increment,
    decrement,
    removeFromCart
} = cartSlice.actions;

export default cartSlice.reducer;
