// src/components/Hero.jsx
import React from 'react';
import { Box, Container, Heading, Text, Button, VStack, HStack, Icon, SimpleGrid, useBreakpointValue } from '@chakra-ui/react';
import { FaTachometerAlt, FaCogs, FaLeaf, FaAward } from 'react-icons/fa';

const Hero = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const Expirence = new Date().getFullYear() - 2020; // Assuming the company started in 2020
  const Experiencemonths = new Date().getMonth() + 1; // Get current month (0-11) and add 1 for 1-12
  const totalExperience = `${Expirence} years and ${Experiencemonths} months`;
  
  return (
    <Box 
      bgGradient="linear(135deg, primary.500 0%, primary.600 100%)" 
      color="white" 
      py={{ base: 10, md: 20 }}
      position="relative"
      overflow="hidden"
    >
      <Container maxW="6xl">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} alignItems="center">
          <VStack align="start" spacing={6}>
            <Heading 
              as="h1" 
              size={isMobile ? "xl" : "2xl"} 
              fontWeight="bold"
              lineHeight="1.2"
            >
              Traditional Grinding
              <br />
              <Text as="span" color="yellow.300">Since 2020</Text>
            </Heading>
            
            <Text fontSize={{ base: "md", md: "lg" }} opacity={0.95}>
              Professional grinding machines for dosa batter, spices, flours, and more. 
              Serving our community with quality and trust for over {Expirence} years.
            </Text>
            
            <HStack spacing={4}>
              <Button 
                as="a" 
                href="#machines" 
                size="lg" 
                bg="white" 
                color="primary.500"
                _hover={{ bg: "gray.100", transform: "translateY(-2px)" }}
                transition="all 0.3s"
              >
                Explore Machines
              </Button>
              <Button 
                as="a" 
                href="#contact" 
                size="lg" 
                variant="outline" 
                borderColor="white"
                _hover={{ bg: "whiteAlpha.200", transform: "translateY(-2px)" }}
                transition="all 0.3s"
              >
                Contact Us
              </Button>
            </HStack>
          </VStack>
          
          <Box display={{ base: "none", md: "block" }}>
            <SimpleGrid columns={2} spacing={6}>
              <StatCard 
                icon={FaTachometerAlt}
                number="5000+"
                label="Machines Sold"
              />
              <StatCard 
                icon={FaCogs}
                number={totalExperience}
                label="Experience"
              />
              <StatCard 
                icon={FaLeaf}
                number="100%"
                label="Traditional Quality"
              />
              <StatCard 
                icon={FaAward}
                number="5000+"
                label="Happy Customers"
              />
            </SimpleGrid>
          </Box>
        </SimpleGrid>
      </Container>
      
      {/* Decorative wave at bottom */}
      <Box 
        position="absolute" 
        bottom="0" 
        left="0" 
        right="0" 
        height="50px"
        bg="white"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 0)" }}
      />
    </Box>
  );
};

const StatCard = ({ icon, number, label }) => {
  return (
    <Box textAlign="center" bg="whiteAlpha.200" p={4} borderRadius="lg" backdropFilter="blur(10px)">
      <Icon as={icon} boxSize={8} mb={2} />
      <Text fontSize="2xl" fontWeight="bold">{number}</Text>
      <Text fontSize="sm">{label}</Text>
    </Box>
  );
};

export default Hero;