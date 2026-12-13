// src/components/GrindServices.jsx
import React from "react";
import {
  Box, Container, Heading, Text, VStack, SimpleGrid, HStack,
  Badge, Icon, Flex, Divider, Spinner, Alert, AlertIcon, Tooltip,
} from "@chakra-ui/react";
import { FaArrowRight, FaSeedling, FaUtensils, FaHeartbeat, FaFire } from "react-icons/fa";
import { useCollection } from "./hooks/usecollection";

const iconMap = {
  seedling: FaSeedling,
  utensils: FaUtensils,
  heartbeat: FaHeartbeat,
  fire: FaFire,
};

const colorMap = {
  orange: "orange.500",
  green: "green.500",
  red: "red.500",
  purple: "purple.500",
};

export default function GrindServices() {
  const { data, loading, error } = useCollection("grindServices");

  return (
    <Box id="grind-services" py={{ base: 10, md: 16 }} bg="gray.50">
      <Container maxW="6xl">
        <VStack spacing={3} mb={10}>
          <Badge colorScheme="purple" fontSize="md" px={3} py={1} borderRadius="full">
            Grinding Services
          </Badge>
          <Heading size={{ base: "xl", md: "2xl" }} textAlign="center">
            What You Bring → What You Get
          </Heading>
          <Text textAlign="center" color="gray.600" maxW="2xl">
            Bring your grains, pulses, or spices — walk out with freshly ground flour,
            batter, masala, or sweet fillings. Every item is ground fresh on demand.
          </Text>
        </VStack>

        {loading && (
          <VStack py={10}>
            <Spinner size="lg" />
            <Text color="gray.500">Loading services…</Text>
          </VStack>
        )}

        {error && (
          <Alert status="error" borderRadius="md">
            <AlertIcon />
            Could not load services: {error}
          </Alert>
        )}

        {!loading && !error && (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {data.map((group) => {
              const IconCmp = iconMap[group.iconName] || FaSeedling;
              const accent = colorMap[group.color] || "blue.500";

              return (
                <Box
                  key={group.id}
                  bg="white"
                  borderRadius="2xl"
                  boxShadow="md"
                  borderWidth={1}
                  borderColor="gray.100"
                  overflow="hidden"
                >
                  {/* Category header */}
                  <Flex
                    align="center"
                    gap={3}
                    px={5}
                    py={4}
                    bg={`${group.color}.50` || "blue.50"}
                    borderBottomWidth={1}
                    borderColor="gray.100"
                  >
                    <Icon as={IconCmp} boxSize={6} color={accent} />
                    <Heading size="md" color={accent}>
                      {group.category}
                    </Heading>
                  </Flex>

                  {/* Rows */}
                  <VStack spacing={0} align="stretch" px={5} py={3}>
                    {(group.items || []).map((item, idx) => (
                      <Box key={idx}>
                        <Flex
                          align="center"
                          justify="space-between"
                          py={3}
                          gap={3}
                          flexWrap="wrap"
                        >
                          {/* Input */}
                          <Box flex="1" minW="120px">
                            <Text fontSize="sm" color="gray.500" mb={0.5}>
                              You bring
                            </Text>
                            <Text fontWeight="semibold" color="gray.800">
                              {item.input}
                            </Text>
                          </Box>

                          <Icon
                            as={FaArrowRight}
                            color={accent}
                            boxSize={4}
                            flexShrink={0}
                          />

                          {/* Output */}
                          <Box flex="1" minW="120px" textAlign="right">
                            <Text fontSize="sm" color="gray.500" mb={0.5}>
                              You get
                            </Text>
                            <Tooltip label={item.note} hasArrow placement="top">
                              <Text fontWeight="bold" color={accent}>
                                {item.output}
                              </Text>
                            </Tooltip>
                            <Text color="gray.500" fontSize="sm">{item.note}</Text>
                          </Box>
                        </Flex>
                        {idx < group.items.length - 1 && <Divider />}
                      </Box>
                    ))}
                  </VStack>
                </Box>
              );
            })}
          </SimpleGrid>
        )}

        <Text textAlign="center" fontSize="sm" color="gray.500" mt={8}>
          * Prices vary by item — please ask at the counter or check the machines
          section for per‑kg rates.
        </Text>
      </Container>
    </Box>
  );
}