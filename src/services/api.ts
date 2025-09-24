// Shared axios instance for all API calls
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api/school';
const API_KEY = process.env.REACT_APP_API_KEY || 'YOUR_API_KEY_HERE';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-api-key': API_KEY,
  },
});
// src/services/api.ts
import axios from 'axios';

interface Club {
  id: string;
  name: string;
  description?: string;
  // Add other club properties as needed
}

const API_URL: string = 'http://94.136.186.169:5005/api/clubs';

export const fetchClubs = async (): Promise<Club[]> => {
  try {
  const response = await axios.get(API_URL);
  return response.data as Club[];
  } catch (error) {
    console.error('Error fetching clubs:', error);
    throw error;
  }
};

// Add more API calls as needed
export const createClub = async (clubData: Omit<Club, 'id'>): Promise<Club> => {
  const response = await axios.post(API_URL, clubData);
  return response.data as Club;
};
