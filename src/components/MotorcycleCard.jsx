// Reusable motorcycle card component
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { ShoppingCart, Eye, Zap, Gauge } from 'lucide-react';

const MotorcycleCard = ({ motorcycle }) => {
  const dispatch = useDispatch();
  
  // Handle adding motorcycle to cart
  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigation when clicking the button
    dispatch(addItem(motorcycle));
    
    // Simple success feedback
    const button = e.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.disabled = true;
    
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1500);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={motorcycle.images[0]}
          alt={motorcycle.name}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
        />
        
        {/* Featured Badge */}
        {motorcycle.featured && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Featured
          </span>
        )}
        
        {/* Stock Status */}
        <span className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${
          motorcycle.inStock 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          {motorcycle.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      
      <div className="p-6">
        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mb-2">
          {motorcycle.category}
        </span>
        
        {/* Name and Price */}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{motorcycle.name}</h3>
        <p className="text-2xl font-bold text-orange-600 mb-3">${motorcycle.price.toLocaleString()}</p>
        
        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">{motorcycle.shortDescription}</p>
        
        {/* Specifications */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Zap className="h-4 w-4" />
            <span>{motorcycle.power}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Gauge className="h-4 w-4" />
            <span>{motorcycle.engine}</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Link
            to={`/product/${motorcycle.id}`}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Eye className="h-4 w-4" />
            <span>View Details</span>
          </Link>
          
          <button
            onClick={handleAddToCart}
            disabled={!motorcycle.inStock}
            className={`flex-1 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 ${
              motorcycle.inStock
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MotorcycleCard;