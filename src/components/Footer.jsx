// Footer component with company information
import React from 'react';
import { Bike, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Bike className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold">MotoManufacturing</span>
            </div>
            <p className="text-gray-400">
              Crafting premium motorcycles with cutting-edge technology and timeless design since 2020.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/catalog" className="hover:text-orange-500 transition-colors">Catalog</a></li>
              <li><a href="/categories" className="hover:text-orange-500 transition-colors">Categories</a></li>
              <li><a href="/reviews" className="hover:text-orange-500 transition-colors">Reviews</a></li>
              <li><a href="/cart" className="hover:text-orange-500 transition-colors">Cart</a></li>
            </ul>
          </div>
          
          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li><span className="hover:text-orange-500 transition-colors cursor-pointer">Sport Bikes</span></li>
              <li><span className="hover:text-orange-500 transition-colors cursor-pointer">Electric</span></li>
              <li><span className="hover:text-orange-500 transition-colors cursor-pointer">Cruisers</span></li>
              <li><span className="hover:text-orange-500 transition-colors cursor-pointer">Adventure</span></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@motomanufacturing.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Detroit, Michigan, USA</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 MotoManufacturing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;