
import { createSlice } from "@reduxjs/toolkit";
import { Coupon } from "./Coupon.js";

const couponSlice = createSlice({
  name: "coupon",

  initialState: {
    code: "",
    discount: 0,
    applied: false,
    message: "",
  },

  reducers: {
    applyCupon: (state, action) => {
      const finalCouponCode = action.payload.trim().toUpperCase();

      if (Object.prototype.hasOwnProperty.call(Coupon, finalCouponCode)) {
        state.code = finalCouponCode;
        state.discount = Coupon[finalCouponCode];
        state.applied = true;
        state.message = `Coupon "${finalCouponCode}" applied! You got ${Coupon[finalCouponCode]}% off.`;
      } else {
        state.code = "";
        state.discount = 0;
        state.applied = false;
        state.message = "Invalid coupon code.";
      }
    },

    resetCoupon: (state) => {
      state.code = "";
      state.discount = 0;
      state.applied = false;
      state.message = "";
    },
  },
});

export const { applyCupon, resetCoupon } = couponSlice.actions;

export default couponSlice.reducer;
