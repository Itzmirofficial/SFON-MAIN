import React from 'react';
import Section from '../components/ui/Section';

const ProductsPage = () => {
  return (
    <Section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder for product cards */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Product 1</h2>
            <p className="text-gray-600">Product description goes here.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Product 2</h2>
            <p className="text-gray-600">Product description goes here.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Product 3</h2>
            <p className="text-gray-600">Product description goes here.</p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ProductsPage;