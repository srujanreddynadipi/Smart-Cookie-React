import React from 'react';

export function SponsorsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Our Sponsors</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Placeholder for sponsor cards */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-gray-500">Sponsor Logo</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Sponsor Name</h3>
          <p className="text-gray-600">Description of the sponsor and their contribution to our project.</p>
        </div>
      </div>
    </div>
  );
}