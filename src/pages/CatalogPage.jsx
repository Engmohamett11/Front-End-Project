// Catalog page displaying all motorcycles
import React from 'react';
import { useSelector } from 'react-redux';
import MotorcycleCard from '../components/MotorcycleCard';
import { Bike } from 'lucide-react';

const CatalogPage = () => {
  // Get motorcycles from Redux store
  const motorcycles = useSelector(state => state.motorcycles.motorcycles);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-3 mb-4">
            <Bike className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Motorcycle Catalog
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explore our complete collection of premium motorcycles. From high-performance sport bikes 
            to comfortable cruisers, find the perfect ride for your lifestyle.
          </p>
          <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
              {motorcycles.length} Motorcycles Available
            </span>
          </div>
        </div>
      </div>
      
      {/* Motorcycles Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {motorcycles.map(motorcycle => (
            <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
          ))}
        </div>
        
        {motorcycles.length === 0 && (
          <div className="text-center py-12">
            <Bike className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No motorcycles found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogPage;