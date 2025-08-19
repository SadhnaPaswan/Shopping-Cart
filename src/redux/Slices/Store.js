import { configureStore } from "@reduxjs/toolkit";
// import { CartSlice } from "./Slices/CartSlice";
// import cartReducer from './slices/cartSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
    reducer:{
        cart: cartReducer,
    }
});