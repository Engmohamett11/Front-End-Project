// Product detail page with comprehensive motorcycle information
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { ShoppingCart, ArrowLeft, Star, Shield, Truck, Phone, Zap, Gauge, Weight, Thermometer as Speedometer } from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  // Find motorcycle by ID
  const motorcycle = useSelector(state => 
    state.motorcycles.motorcycles.find(bike => bike.id === parseInt(id))
  );
  
  // Handle case where motorcycle is not found
  if (!motorcycle) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Motorcycle Not Found</h2>
          <p className="text-gray-600 mb-6">The motorcycle you're looking for doesn't exist.</p>
          <Link
            to="/catalog"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addItem(motorcycle));
    }
    // Navigate to cart after adding
    navigate('/cart');
  };
  
  const handleRequestOrder = () => {
    // Navigate to order request page with motorcycle info
    navigate('/order-request', { 
      state: { 
        motorcycle: motorcycle,
        quantity: quantity 
      } 
    });
  };
  
  const specifications = [
    { icon: <Zap className="h-5 w-5" />, label: "Power", value: motorcycle.power },
    { icon: <Gauge className="h-5 w-5" />, label: "Engine", value: motorcycle.engine },
    { icon: <Weight className="h-5 w-5" />, label: "Weight", value: motorcycle.weight },
    { icon: <Speedometer className="h-5 w-5" />, label: "Top Speed", value: motorcycle.topSpeed },
  ];
  
  const features = [
    { icon: <Shield className="h-6 w-6" />, title: "2 Year Warranty", description: "Comprehensive coverage" },
    { icon: <Truck className="h-6 w-6" />, title: "Free Delivery", description: "Within 50 miles" },
    { icon: <Phone className="h-6 w-6" />, title: "24/7 Support", description: "Expert assistance" },
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </button>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={motorcycle.images[selectedImage]}
                  alt={motorcycle.name}
                  className="w-full h-96 object-cover"
                />
                {!motorcycle.inStock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-6 py-2 rounded-lg text-lg font-semibold">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>
              
              {/* Image Thumbnails */}
              <div className="flex space-x-2">
                {motorcycle.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                      selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt={`${motorcycle.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Product Info */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {motorcycle.category}
                  </span>
                  {motorcycle.featured && (
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                  )}
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{motorcycle.name}</h1>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-5 w-5 fill-current text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-gray-600">(4.8 out of 5)</span>
                </div>
                <p className="text-4xl font-bold text-orange-600 mb-4">${motorcycle.price.toLocaleString()}</p>
              </div>
              
              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{motorcycle.description}</p>
              </div>
              
              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="text-blue-600">{spec.icon}</div>
                      <div>
                        <p className="text-sm text-gray-500">{spec.label}</p>
                        <p className="font-semibold text-gray-900">{spec.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Quantity Selector */}
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100 transition-colors duration-200"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-100 transition-colors duration-200"
                  >
                    +
                  </button>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!motorcycle.inStock}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center justify-center space-x-2 ${
                    motorcycle.inStock
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart (${(motorcycle.price * quantity).toLocaleString()})</span>
                </button>
                
                <button
                  onClick={handleRequestOrder}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Request Custom Order
                </button>
              </div>
            </div>
          </div>
          
          {/* Features Section */}
          <div className="border-t border-gray-200 p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">What's Included</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="text-blue-600">{feature.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;