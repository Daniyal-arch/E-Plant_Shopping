import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../Store/cartSlice";
import { plants, categories } from "../data/plantsData";
import {
  Box,
  Input,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Image,
  Button,
  useToast,
  Badge,
  Flex,
  Tooltip,
} from "@chakra-ui/react";

function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const dispatch = useDispatch();
  const toast = useToast();

  const filteredAndSortedProducts = plants
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart`,
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box p={5}>
      <Stack spacing={4} mb={5}>
        <Flex gap={4} wrap="wrap">
          <Input
            placeholder="Search plants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            maxW="300px"
          />
          <Select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            maxW="200px"
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
          </Select>
          <Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            maxW="200px"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </Flex>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 4 }} spacing={6}>
        {filteredAndSortedProducts.map((product) => (
          <Box
            key={product.id}
            p={4}
            borderWidth="1px"
            borderRadius="lg"
            bg="white"
            shadow="sm"
            _hover={{ shadow: "md" }}
          >
            <Image
              src={product.image}
              alt={product.name}
              height="250px"
              width="100%"
              objectFit="cover"
              borderRadius="md"
            />
            <Stack mt={4} spacing={2}>
              <Flex justify="space-between" align="center">
                <Text fontSize="xl" fontWeight="bold">
                  {product.name}
                </Text>
                <Badge colorScheme="green">{product.category}</Badge>
              </Flex>
              <Text color="gray.600">{product.description}</Text>
              <Text fontSize="lg" fontWeight="semibold" color="green.600">
                ${product.price.toFixed(2)}
              </Text>
              <Tooltip label={product.care.light + " | " + product.care.water}>
                <Text fontSize="sm" color="gray.500">
                  Hover for care instructions
                </Text>
              </Tooltip>
              <Button
                colorScheme="green"
                onClick={() => handleAddToCart(product)}
                isDisabled={product.stock === 0}
              >
                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </Button>
            </Stack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

export default ProductList;
