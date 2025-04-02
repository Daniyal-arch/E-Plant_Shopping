import { 
  Box, 
  Container, 
  Heading, 
  SimpleGrid, 
  Text, 
  Image,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Button,
} from "@chakra-ui/react";
import { useState } from "react";

const blogPosts = [
  {
    title: "Benefits of Indoor Plants",
    summary: "Indoor plants not only beautify your space but also purify air and reduce stress...",
    content: `Indoor plants have become increasingly popular in recent years, and for good reason. These green companions offer far more than mere aesthetic appeal – they bring a multitude of physical and psychological benefits to our indoor environments.

    First and foremost, indoor plants are natural air purifiers. Through photosynthesis, they absorb carbon dioxide and release oxygen, but their benefits go beyond this basic exchange. Many common houseplants, such as Spider Plants, Snake Plants, and Peace Lilies, have been proven to remove harmful volatile organic compounds (VOCs) from the air. These toxins, which can be found in everyday items like paint, furniture, and cleaning supplies, are effectively filtered out by plants, creating a healthier living environment.

    The psychological benefits of indoor plants are equally impressive. Studies have shown that being around plants can reduce stress levels, improve mood, and increase productivity. The simple act of caring for plants can be therapeutic, providing a sense of purpose and connection to nature. In our increasingly digital world, this connection to living things becomes even more vital for our mental well-being.

    Plants also help in creating a more comfortable indoor environment by increasing humidity levels. This can be particularly beneficial during winter months when heating systems can make indoor air uncomfortably dry. The increased humidity can help prevent dry skin, reduce the incidence of respiratory problems, and even lower the risk of catching colds.

    Furthermore, indoor plants can enhance concentration and creativity. Research has shown that students perform better on tests and workers are more productive when plants are present in their environment. The natural shapes and patterns of plants can help reduce mental fatigue and increase attention span.`,
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=800",
    author: "Sarah Green",
    date: "March 15, 2024"
  },
  {
    title: "Plant Care 101: Essential Guide for Beginners",
    summary: "Learn the basics of watering, sunlight requirements, and soil maintenance...",
    content: `Starting your journey into plant parenthood can seem daunting, but with some basic knowledge and attention, anyone can develop a thriving indoor garden. This comprehensive guide will walk you through the essential aspects of plant care.

    Understanding Watering:
    The most common mistake new plant owners make is improper watering. Each plant has unique water needs, but there are some general rules to follow. Always check the soil moisture before watering – insert your finger about an inch into the soil; if it feels dry at that depth, it's time to water. It's better to underwater than overwater, as most plants can recover from drought but root rot from overwatering can be fatal.

    Light Requirements:
    Light is crucial for plant growth, but not all plants need the same amount. Understanding your home's light conditions is essential for choosing the right plants. South-facing windows provide bright, direct light, while north-facing windows offer gentle, indirect light. Most indoor plants prefer bright, indirect light to prevent leaf burn. Some hardy plants like Snake Plants and ZZ Plants can tolerate lower light conditions.

    Soil and Nutrition:
    Quality potting soil provides the foundation for healthy plants. Use well-draining potting mix specific to indoor plants, and consider adding perlite or orchid bark to improve drainage for moisture-sensitive plants. Most indoor plants benefit from fertilization during the growing season (spring and summer) but require less feeding during winter months.

    Temperature and Humidity:
    Most houseplants thrive in temperatures between 65-80°F (18-27°C). Avoid placing plants near drafts, air conditioning vents, or heating sources. Many tropical plants appreciate higher humidity levels than typical homes provide. Using a humidity tray, grouping plants together, or running a humidifier can help maintain appropriate moisture levels in the air.

    Common Problems and Solutions:
    Learn to recognize signs of distress in your plants. Yellow leaves often indicate overwatering, while brown leaf tips might suggest low humidity or mineral buildup from tap water. Regularly inspect your plants for pests like spider mites or mealybugs, and address issues promptly with appropriate treatments.`,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
    author: "Michael Torres",
    date: "March 16, 2024"
  }
];

function Blog() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedPost, setSelectedPost] = useState(null);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    onOpen();
  };

  return (
    <Box bgGradient="linear(to-b, green.50, white)" minH="100vh" py={10}>
      <Container maxW="container.xl">
        <Heading 
          textAlign="center" 
          mb={10} 
          color="green.700"
          fontSize={{ base: "3xl", md: "4xl" }}
        >
          Plant Care & Tips
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {blogPosts.map((post, index) => (
            <Box 
              key={index}
              bg="white"
              boxShadow="xl"
              rounded="lg"
              overflow="hidden"
              transition="transform 0.3s"
              _hover={{ transform: "translateY(-5px)", cursor: "pointer" }}
              onClick={() => handlePostClick(post)}
            >
              <Image 
                src={post.image} 
                alt={post.title}
                h="200px"
                w="full"
                objectFit="cover"
              />
              <Box p={6}>
                <Heading size="md" mb={3} color="green.600">
                  {post.title}
                </Heading>
                <Text color="gray.600" noOfLines={3}>{post.summary}</Text>
                <Button
                  mt={4}
                  colorScheme="green"
                  variant="outline"
                  size="sm"
                >
                  Read More
                </Button>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Container>

      {/* Blog Post Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader color="green.600">{selectedPost?.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            {selectedPost && (
              <>
                <Image
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  w="full"
                  h="300px"
                  objectFit="cover"
                  borderRadius="md"
                  mb={4}
                />
                <Text fontSize="sm" color="gray.500" mb={4}>
                  By {selectedPost.author} | {selectedPost.date}
                </Text>
                <Text whiteSpace="pre-line" color="gray.700">
                  {selectedPost.content}
                </Text>
              </>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default Blog;
