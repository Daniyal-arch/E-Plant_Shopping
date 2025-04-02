const API_KEY = 'your_api_key'; // Get from the API provider
const BASE_URL = 'https://api_endpoint';

export const fetchPlants = async () => {
  try {
    const response = await fetch(`${BASE_URL}/plants?key=${API_KEY}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching plants:', error);
    return [];
  }
};
