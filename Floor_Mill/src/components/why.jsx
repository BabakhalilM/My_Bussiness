// src/components/WhyChooseUs.jsx
// import React from 'react';
import PropTypes from "prop-types";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Icon,
  Badge,
} from "@chakra-ui/react";
import {
  FaTrophy,
  FaClock,
  FaHandHoldingHeart,
  FaCogs,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const Expirence = new Date().getFullYear() - 2020; // Assuming the company started in 2020
  const Experiencemonths = new Date().getMonth() + 1; // Get current month (0-11) and add 1 for 1-12
  const totalExperience = `${Expirence} years and ${Experiencemonths} months`;
  
  const features = [
    {
      icon: FaTrophy,
      title: totalExperience,
      description: "excellence in grinding technology",
      color: "gold",
    },
    {
      icon: FaHandHoldingHeart,
      title: "Traditional Quality",
      description:
        "Preserving traditional grinding methods with modern technology",
      color: "green",
    },
    {
      icon: FaCogs,
      title: "Heavy Duty Build",
      description: "Industrial-grade machines built to last for years",
      color: "blue",
    },
    {
      icon: FaUsers,
      title: "5,000+ Happy Customers",
      description: "Trusted by families and businesses across the region",
      color: "purple",
    },
    {
      icon: FaClock,
      title: "Quick Service",
      description: "Same-day service and support for urgent needs",
      color: "orange",
    },
    //   {
    //     icon: FaShieldAlt,
    //     title: "Warranty Included",
    //     description: "2-year warranty on all our machines",
    //     color: "red"
    //   },
    {
      icon: FaAward,
      title: "Quality Assured",
      description: "",
      color: "teal",
    },
    //   {
    //     icon: FaToolbox,
    //     title: "Expert Guidance",
    //     description: "Free consultation and usage training",
    //     color: "cyan"
    //   }
  ];
  // const isMobile = useBreakpointValue({ base: true, md: false });

  return (
    <Box id="why-choose-us" py={{ base: 8, md: 16 }} bg="gray.50">
      <Container maxW="6xl">
        <VStack spacing={4} mb={{ base: 8, md: 12 }}>
          <Badge
            colorScheme="primary"
            fontSize="md"
            px={3}
            py={1}
            borderRadius="full"
          >
            Why Choose Us
          </Badge>
          <Heading
            as="h2"
            size={{ base: "xl", md: "2xl" }}
            textAlign="center"
            bgGradient="linear(135deg, primary.500, primary.700)"
            bgClip="text"
          >
            Your Trusted Grinding Partner
          </Heading>
          <Text textAlign="center" color="gray.600" maxW="2xl">
            We combine traditional knowledge with modern technology to deliver
            the best grinding solutions
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={8}>
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </SimpleGrid>

        {/* Trust Badges */}
        <Box mt={12} p={6} bg="white" borderRadius="2xl" boxShadow="lg">
          <SimpleGrid columns={{ base: 2, md: 5 }} spacing={12}>
            <TrustBadge number={totalExperience} label="Years in Business" />
            {/* <TrustBadge number="5,000+" label="Machines Sold" /> */}
            <TrustBadge number="100%" label="Customer Satisfaction" />
            <TrustBadge number="16/7" label="Customer Support" />
            {/* <TrustBadge number="Lifetime" label="Service Support" /> */}
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
};

const FeatureCard = ({ feature, index }) => {
  return (
    <VStack
      spacing={4}
      p={6}
      bg="white"
      borderRadius="xl"
      boxShadow="md"
      textAlign="center"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-5px)", boxShadow: "xl" }}
      animation={`fadeInUp 0.5s ease-out ${index * 0.1}s both`}
    >
      <Box
        p={3}
        bg={`${feature.color}.50`}
        borderRadius="full"
        color={`${feature.color}.500`}
      >
        <Icon as={feature.icon} boxSize={8} />
      </Box>
      <Heading as="h3" size="sm">
        {feature.title}
      </Heading>
      <Text fontSize="sm" color="gray.600" textAlign="center">
        {feature.description}
      </Text>
    </VStack>
  );
};

FeatureCard.propTypes = {
  feature: PropTypes.shape({
    icon: PropTypes.elementType.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

const TrustBadge = ({ number, label }) => {
  return (
    <VStack spacing={1}>
      <Text fontSize="2xl" fontWeight="bold" color="primary.500">
        {number}
      </Text>
      <Text fontSize="sm" color="gray.600">
        {label}
      </Text>
    </VStack>
  );
};

TrustBadge.propTypes = {
  number: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

export default WhyChooseUs;
