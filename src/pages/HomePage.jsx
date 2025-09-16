// Home page with hero section and featured motorcycles
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, Award, Shield, Wrench, Users } from 'lucide-react';
import MotorcycleCard from '../components/MotorcycleCard';

const HomePage = () => {
  // Get featured motorcycles from Redux store
  const motorcycles = useSelector(state => state.motorcycles.motorcycles);
  const featuredMotorcycles = motorcycles.filter(bike => bike.featured);
  
  const features = [
    {
      icon: <Award className="h-8 w-8 text-orange-500" />,
      title: "Premium Quality",
      description: "Every motorcycle is crafted with precision and attention to detail"
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-500" />,
      title: "Lifetime Warranty",
      description: "We stand behind our products with comprehensive warranty coverage"
    },
    {
      icon: <Wrench className="h-8 w-8 text-orange-500" />,
      title: "Expert Service",
      description: "Professional maintenance and support from certified technicians"
    },
    {
      icon: <Users className="h-8 w-8 text-orange-500" />,
      title: "Community",
      description: "Join thousands of riders in our passionate community"
    }
  ];
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className=" bg-[url('https://i.pinimg.com/736x/86/5b/a4/865ba471e0d043fc05731297254f8ae8.jpg')] bg-cover bg-center bg-no-repeat h-screen to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Ride Beyond Limits
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Discover our premium collection of motorcycles designed for every adventure. 
              From electric innovations to classic cruisers, find your perfect ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/catalog"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/categories"
                className="border-2 border-white hover:bg-white hover:text-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MotoManufacturing?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're more than just a motorcycle manufacturer. We're passionate about creating 
              exceptional riding experiences that last a lifetime.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Motorcycles Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Motorcycles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and innovative motorcycles, handpicked for their 
              exceptional performance and design.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMotorcycles.map(motorcycle => (
              <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/catalog"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>View All Motorcycles</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Join thousands of riders who trust MotoManufacturing for their adventures.
          </p>
          <Link
            to="/catalog"
            className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;