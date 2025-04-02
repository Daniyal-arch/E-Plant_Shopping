import { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Input,
  VStack,
  useToast,
  Spinner,
  Alert,
  AlertIcon,
  SimpleGrid,
  Card,
  CardBody,
} from '@chakra-ui/react';
import { getPlantRecommendations } from '../services/aiService';

function PlantRecommender() {
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const toast = useToast();

  // Get user's location automatically
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&limit=1&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
          );
          const data = await response.json();
          setLocation(data[0].name);
        } catch (error) {
          console.error('Error getting location:', error);
        }
      });
    }
  };

  const getRecommendations = async () => {
    if (!location) {
      toast({
        title: 'Please enter your location',
        status: 'warning',
        duration: 3000,
      });
      return;
    }

    setLoading(true);
    try {
      // Get climate data from OpenWeather API
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}&units=metric`
      );
      const weatherData = await weatherResponse.json();

      // Check for API key related errors
      if (weatherData.cod === 401) {
        throw new Error('Invalid API key. Please check your OpenWeather API configuration.');
      }

      // Check for other API errors
      if (weatherData.cod !== 200) {
        throw new Error(weatherData.message || 'Location not found');
      }

      // Validate the required weather data exists
      if (!weatherData.main || typeof weatherData.main.temp === 'undefined') {
        throw new Error('Unable to fetch weather data for this location');
      }

      const climate = {
        temp: weatherData.main.temp,
        humidity: weatherData.main.humidity || 0,
        description: weatherData.weather?.[0]?.description || 'Unknown'
      };

      const recommendations = await getPlantRecommendations(location, JSON.stringify(climate));
      setRecommendations(recommendations);
    } catch (error) {
      console.error('Weather API Error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to get recommendations',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
      setRecommendations(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={8}>
        <Heading color="green.600">AI Plant Recommendations</Heading>
        <Text textAlign="center">
          Get personalized plant suggestions based on your location and climate
        </Text>
        
        <Box w="100%" maxW="md">
          <VStack spacing={4}>
            <Input
              placeholder="Enter your location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <Button onClick={getUserLocation} variant="outline">
              Use My Location
            </Button>
            <Button
              colorScheme="green"
              onClick={getRecommendations}
              isLoading={loading}
              loadingText="Getting Recommendations"
              w="100%"
            >
              Get Recommendations
            </Button>
          </VStack>
        </Box>

        {loading && <Spinner size="xl" color="green.500" />}

        {recommendations && (
          <Box w="100%">
            <Alert status="success" mb={4}>
              <AlertIcon />
              Here are your personalized plant recommendations
            </Alert>
            <Text whiteSpace="pre-line">{recommendations}</Text>
          </Box>
        )}
      </VStack>
    </Container>
  );
}

export default PlantRecommender;
