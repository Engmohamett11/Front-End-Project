// Motorcycle inventory management slice
import { createSlice } from '@reduxjs/toolkit';
import { motorcycles } from '../data/motorcycles';

const initialState = {
  motorcycles: motorcycles, // Initialize with demo data
  filteredMotorcycles: motorcycles,
  selectedCategory: 'All',
  searchQuery: '',
};

const motorcycleSlice = createSlice({
  name: 'motorcycles',
  initialState,
  reducers: {
    // Add new motorcycle (for admin dashboard)
    addMotorcycle: (state, action) => {
      const newMotorcycle = {
        ...action.payload,
        id: Date.now(), // Simple ID generation for demo
      };
      state.motorcycles.push(newMotorcycle);
      // Re-apply current filters
      motorcycleSlice.caseReducers.applyFilters(state);
    },
    
    // Update existing motorcycle
    updateMotorcycle: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.motorcycles.findIndex(bike => bike.id === id);
      if (index !== -1) {
        state.motorcycles[index] = { ...state.motorcycles[index], ...updates };
        motorcycleSlice.caseReducers.applyFilters(state);
      }
    },
    
    // Set category filter
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      motorcycleSlice.caseReducers.applyFilters(state);
    },
    
    // Set search query
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      motorcycleSlice.caseReducers.applyFilters(state);
    },
    
    // Apply filters based on category and search
    applyFilters: (state) => {
      let filtered = state.motorcycles;
      
      // Filter by category
      if (state.selectedCategory !== 'All') {
        filtered = filtered.filter(bike => bike.category === state.selectedCategory);
      }
      
      // Filter by search query
      if (state.searchQuery.trim() !== '') {
        filtered = filtered.filter(bike =>
          bike.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          bike.category.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      }
      
      state.filteredMotorcycles = filtered;
    }
  }
});

export const { addMotorcycle, updateMotorcycle, setCategory, setSearchQuery, applyFilters } = motorcycleSlice.actions;
export default motorcycleSlice.reducer;