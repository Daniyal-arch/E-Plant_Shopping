import { 
  Box, 
  Container, 
  Heading, 
  Text, 
  Button, 
  Image, 
  Stack, 
  SimpleGrid, 
  Badge,
  Icon,
  useColorModeValue,
  Flex,
  VStack,
  HStack,
  Divider,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FaLeaf, FaTruck, FaRegCreditCard, FaPhoneAlt } from 'react-icons/fa';

function LandingPage() {
  const specialOffers = [
    {
      title: "Spring Sale",
      discount: "20% OFF",
      code: "SPRING20",
      description: "On all indoor plants",
      expiry: "Valid until April 30th"
    },
    {
      title: "Bundle & Save",
      discount: "Buy 2 Get 1 Free",
      code: "B2G1FREE",
      description: "On selected succulents",
      expiry: "Limited time offer"
    },
    {
      title: "New Customer Special",
      discount: "15% OFF",
      code: "WELCOME15",
      description: "On your first purchase",
      expiry: "One-time use only"
    }
  ];

  const featuredPlants = [
    {
      name: "Monstera Deliciosa",
      price: "$35.99",
      image: "https://images.unsplash.com/photo-1614594075929-b3113b08fa34",
      tag: "Best Seller"
    },
    {
      name: "Snake Plant",
      price: "$25.99",
      image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333",
      tag: "Easy Care"
    },
    {
      name: "Peace Lily",
      price: "$28.99",
      image: "https://images.unsplash.com/photo-1593691509544-d6c29398c4c6",
      tag: "Air Purifying"
    }
  ];

  return (
    <Box>
      {/* Hero Section with Animation */}
      <Box
        bgGradient="linear(to-r, green.400, green.600)"
        color="white"
        py={{ base: 20, md: 28 }}
        position="relative"
        overflow="hidden"
      >
        <Container maxW="container.xl">
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={10}
            align="center"
          >
            <Box flex={1} position="relative" zIndex={1}>
              <Heading
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                mb={6}
                animation="fadeIn 1s ease-in"
              >
                Transform Your Space<br />
                with Nature's Beauty
              </Heading>
              <Text fontSize={{ base: "md", lg: "lg" }} mb={8}>
                Discover our curated collection of premium indoor plants,
                thoughtfully selected to bring life and harmony to your home.
              </Text>
              <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
                <Button
                  as={RouterLink}
                  to="/products"
                  size="lg"
                  bg="white"
                  color="green.500"
                  _hover={{ bg: "green.50" }}
                >
                  Shop Now
                </Button>
                <Button
                  as={RouterLink}
                  to="/blog"
                  size="lg"
                  variant="outline"
                  borderColor="white"
                  _hover={{ bg: "whiteAlpha.200" }}
                >
                  Read Plant Care Tips
                </Button>
              </Stack>
            </Box>
            <Box
              flex={1}
              transform={{ base: "none", md: "rotate(-5deg)" }}
              transition="transform 0.3s ease"
              _hover={{ transform: "rotate(0deg)" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
                alt="Plants"
                borderRadius="xl"
                shadow="2xl"
              />
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Special Offers Section */}
      <Box py={16} bg="gray.50">
        <Container maxW="container.xl">
          <Heading textAlign="center" mb={10} color="green.600">
            Special Offers
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            {specialOffers.map((offer, index) => (
              <Box
                key={index}
                bg="white"
                p={6}
                rounded="lg"
                shadow="md"
                borderWidth="1px"
                borderColor="green.100"
                textAlign="center"
                transition="transform 0.2s"
                _hover={{ transform: "translateY(-5px)" }}
              >
                <Badge colorScheme="green" mb={2}>
                  {offer.title}
                </Badge>
                <Heading size="xl" color="green.500" mb={2}>
                  {offer.discount}
                </Heading>
                <Text fontWeight="bold" color="gray.600" mb={2}>
                  Code: {offer.code}
                </Text>
                <Text color="gray.500" mb={2}>
                  {offer.description}
                </Text>
                <Text fontSize="sm" color="gray.400">
                  {offer.expiry}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Featured Plants Section */}
      <Box py={16}>
        <Container maxW="container.xl">
          <Heading textAlign="center" mb={10} color="green.600">
            Featured Plants
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
            {featuredPlants.map((plant, index) => (
              <Box
                key={index}
                bg="white"
                rounded="lg"
                overflow="hidden"
                shadow="md"
                transition="transform 0.2s"
                _hover={{ transform: "translateY(-5px)" }}
              >
                <Image
                  src={plant.image}
                  alt={plant.name}
                  h="300px"
                  w="full"
                  objectFit="cover"
                />
                <Box p={6}>
                  <Badge colorScheme="green" mb={2}>
                    {plant.tag}
                  </Badge>
                  <Heading size="md" mb={2}>
                    {plant.name}
                  </Heading>
                  <Text color="green.600" fontWeight="bold">
                    {plant.price}
                  </Text>
                  <Button
                    as={RouterLink}
                    to="/products"
                    mt={4}
                    colorScheme="green"
                    variant="outline"
                    w="full"
                  >
                    View Details
                  </Button>
                </Box>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Box py={16} bg="gray.50">
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 1, md: 4 }} spacing={10}>
            <VStack align="center" spacing={4}>
              <Icon as={FaLeaf} w={8} h={8} color="green.500" />
              <Heading size="md">Premium Plants</Heading>
              <Text textAlign="center" color="gray.600">
                Carefully selected and nurtured plants
              </Text>
            </VStack>
            <VStack align="center" spacing={4}>
              <Icon as={FaTruck} w={8} h={8} color="green.500" />
              <Heading size="md">Free Delivery</Heading>
              <Text textAlign="center" color="gray.600">
                On orders above $100
              </Text>
            </VStack>
            <VStack align="center" spacing={4}>
              <Icon as={FaRegCreditCard} w={8} h={8} color="green.500" />
              <Heading size="md">Secure Payment</Heading>
              <Text textAlign="center" color="gray.600">
                100% secure payment
              </Text>
            </VStack>
            <VStack align="center" spacing={4}>
              <Icon as={FaPhoneAlt} w={8} h={8} color="green.500" />
              <Heading size="md">24/7 Support</Heading>
              <Text textAlign="center" color="gray.600">
                Dedicated customer support
              </Text>
            </VStack>
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
}

export default LandingPage;
