import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Image,
  SimpleGrid,
  Icon,
  Link,
  VStack,
  HStack,
  Divider,
} from "@chakra-ui/react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaPinterest } from 'react-icons/fa';

function About() {
  const socialLinks = [
    { icon: FaFacebook, url: "https://facebook.com/paradisenursery", color: "facebook.500" },
    { icon: FaInstagram, url: "https://instagram.com/paradisenursery", color: "pink.500" },
    { icon: FaLinkedin, url: "https://linkedin.com/company/paradisenursery", color: "linkedin.500" },
    { icon: FaTwitter, url: "https://twitter.com/paradisenursery", color: "twitter.500" },
    { icon: FaPinterest, url: "https://pinterest.com/paradisenursery", color: "red.500" }
  ];

  return (
    <Box bg="gray.50" minH="100vh">
      <Container maxW="container.xl" py={12}>
        {/* Hero Section */}
        <Stack spacing={8} align="center" textAlign="center" mb={16}>
          <Heading size="2xl" color="green.600">
            Our Story
          </Heading>
          <Image
            src="https://images.unsplash.com/photo-1558350315-8aa00e8e4590"
            alt="Nursery Overview"
            borderRadius="xl"
            width="full"
            maxH="400px"
            objectFit="cover"
          />
          <Text fontSize="xl" color="gray.600" maxW="800px" lineHeight="1.8">
            At Paradise Nursery, our motto is "Bringing Nature's Beauty Home." 
            Founded in 2010, we've dedicated ourselves to cultivating not just plants, 
            but relationships with plant enthusiasts across the country. We believe that 
            every home deserves the touch of nature's artistry, and every person can be 
            a successful plant parent with the right guidance and support.
            
            Our commitment goes beyond selling plants – we're cultivating a community 
            of plant lovers, sharing knowledge, and promoting sustainable living practices. 
            Through our carefully curated selection of plants and dedicated customer support, 
            we're making the joy of gardening accessible to everyone, from novice growers 
            to seasoned botanists.
          </Text>
        </Stack>

        {/* Stats Section */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mb={16}>
          <Box textAlign="center" p={6} bg="white" rounded="lg" shadow="md">
            <Heading size="2xl" color="green.500" mb={2}>10+</Heading>
            <Text fontWeight="medium">Years of Experience</Text>
          </Box>
          <Box textAlign="center" p={6} bg="white" rounded="lg" shadow="md">
            <Heading size="2xl" color="green.500" mb={2}>5000+</Heading>
            <Text fontWeight="medium">Happy Customers</Text>
          </Box>
          <Box textAlign="center" p={6} bg="white" rounded="lg" shadow="md">
            <Heading size="2xl" color="green.500" mb={2}>300+</Heading>
            <Text fontWeight="medium">Plant Varieties</Text>
          </Box>
        </SimpleGrid>

        {/* Gallery Section */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} mb={16}>
          <Image
            src="https://images.unsplash.com/photo-1604762524889-3e2fcc145683"
            alt="Nursery Interior"
            borderRadius="lg"
            objectFit="cover"
            h="300px"
          />
          <Image
            src="https://images.unsplash.com/photo-1582131503261-fca1d1c0589f"
            alt="Plant Care"
            borderRadius="lg"
            objectFit="cover"
            h="300px"
          />
          <Image
            src="https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5"
            alt="Our Team"
            borderRadius="lg"
            objectFit="cover"
            h="300px"
          />
        </SimpleGrid>

        {/* Social Media Section */}
        <VStack spacing={6}>
          <Heading size="lg" color="green.600">
            Connect With Us
          </Heading>
          <HStack spacing={6}>
            {socialLinks.map((social, index) => (
              <Link 
                key={index} 
                href={social.url} 
                isExternal
                _hover={{ transform: "translateY(-2px)" }}
                transition="all 0.3s"
              >
                <Icon 
                  as={social.icon} 
                  w={8} 
                  h={8} 
                  color={social.color}
                  _hover={{ color: "green.500" }}
                />
              </Link>
            ))}
          </HStack>
          <Divider my={6} />
          <Text color="gray.500">
            Follow us on social media for daily plant care tips, new arrivals, and exclusive offers!
          </Text>
        </VStack>
      </Container>
    </Box>
  );
}

export default About;
