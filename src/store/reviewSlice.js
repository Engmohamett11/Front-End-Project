// Customer reviews management slice
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reviews: [
    {
      id: 1,
      name: "John Smith",
      motorcycle: "Thunder Beast 1200",
      rating: 5,
      comment: "Amazing bike! The power delivery is incredible and the build quality is outstanding.",
      date: "2024-01-15"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      motorcycle: "Electric Rider X1",
      rating: 4,
      comment: "Love the instant torque and eco-friendly nature. Perfect for city commuting.",
      date: "2024-01-10"
    },
    {
      id: 3,
      name: "Mike Wilson",
      motorcycle: "Cruiser Classic 800",
      rating: 5,
      comment: "Comfortable for long rides. The classic styling is exactly what I was looking for.",
      date: "2024-01-08"
    }
  ]
};

const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    // Add new customer review
    addReview: (state, action) => {
      const newReview = {
        ...action.payload,
        id: Date.now(), // Simple ID generation
        date: new Date().toISOString().split('T')[0] // Current date
      };
      state.reviews.unshift(newReview); // Add to beginning of array
    }
  }
});

export const { addReview } = reviewSlice.actions;
export default reviewSlice.reducer;