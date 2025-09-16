// Redux store configuration using Redux Toolkit
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import motorcycleReducer from './motorcycleSlice';
import reviewReducer from './reviewSlice';

// Configure the Redux store with multiple slices
export const store = configureStore({
  reducer: {
    cart: cartReducer,        // Cart management
    motorcycles: motorcycleReducer, // Motorcycle inventory
    reviews: reviewReducer,   // Customer reviews
  },
});