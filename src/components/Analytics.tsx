import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    // This is where you would initialize analytics
    // Example: if you were using Google Analytics
    console.log(`Page view: ${location.pathname}${location.search}`);
  }, [location]);

  return null;
};