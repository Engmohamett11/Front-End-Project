// Categories page with filtering and search functionality
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setSearchQuery } from '../store/motorcycleSlice';
import MotorcycleCard from '../components/MotorcycleCard';
import { Search, Filter, Bike } from 'lucide-react';
import { categories } from '../data/motorcycles';

const CategoriesPage = () => {
  const dispatch = useDispatch();
  
  // Get state from Redux store
  const { filteredMotorcycles, selectedCategory, searchQuery } = useSelector(state => state.motorcycles);
  
  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
  };
  
  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Browse Categories
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mb-6">
            Filter our motorcycle collection by category and search for specific models. 
            Find exactly what you're looking for with our advanced filtering system.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search motorcycles..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Filter Section */}
      <div className="container mx-auto px-4 py-6">
        {/* Category Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'All' ? 'All Motorcycles' : `${selectedCategory} Motorcycles`}
            </h2>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
              {filteredMotorcycles.length} Results
            </span>
          </div>
        </div>
        
        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMotorcycles.map(motorcycle => (
            <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
          ))}
        </div>
        
        {/* No Results */}
        {filteredMotorcycles.length === 0 && (
          <div className="text-center py-12">
            <Bike className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No motorcycles found</h3>
            <p className="text-gray-500 mb-4">
              {searchQuery 
                ? `No results for "${searchQuery}" in ${selectedCategory === 'All' ? 'all categories' : selectedCategory}`
                : `No motorcycles available in ${selectedCategory} category`
              }
            </p>
            <button
              onClick={() => {
                dispatch(setCategory('All'));
                dispatch(setSearchQuery(''));
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;