import React from 'react';
import { Cookie } from 'lucide-react';

export const Logo: React.FC = () => {
  return (
    <div className="relative">
      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary-100">
        <Cookie className="h-6 w-6 text-primary-600" />
      </div>
      <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary-500 animate-pulse"></div>
    </div>
  );
};