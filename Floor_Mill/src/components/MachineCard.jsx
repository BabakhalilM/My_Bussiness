// src/components/Machines.jsx
import { useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Image,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  List,
  ListItem,
  ListIcon,
  Badge,
  HStack,
  Icon,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  useBreakpointValue,
} from "@chakra-ui/react";
// import { FaCheckCircle, FaIndustry, FaUtensils, FaSeedling, FaFire } from 'react-icons/fa';
import {
  FaLeaf,
  FaFire,
  FaCheckCircle,
  FaUtensils,
  FaSeedling,
  FaIndustry,
} from "react-icons/fa";
import { useCollection } from "./hooks/usecollection";

const Machines = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedMachine, setSelectedMachine] = useState(null);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const { data: machines } = useCollection("machines");

  const openDetails = (machine) => {
    setSelectedMachine(machine);
    onOpen();
  };

  return (
    <Box id="machines" py={{ base: 8, md: 16 }} bg="gray.50">
      <Container maxW="6xl">
        <VStack spacing={4} mb={{ base: 8, md: 12 }}>
          <Badge
            colorScheme="primary"
            fontSize="md"
            px={3}
            py={1}
            borderRadius="full"
          >
            Our Products
          </Badge>
          <Heading
            as="h2"
            size={isMobile ? "xl" : "2xl"}
            textAlign="center"
            bgGradient="linear(135deg, primary.500, primary.700)"
            bgClip="text"
          >
            Premium Grinding Machines
          </Heading>
          <Text textAlign="center" color="gray.600" maxW="2xl">
            Discover our range of high-quality grinding machines designed for
            traditional Indian cooking needs
          </Text>
        </VStack>

        <Tabs variant="soft-rounded" colorScheme="primary" isFitted={isMobile}>
          <TabList
            mb={8}
            overflowX="auto"
            whiteSpace="nowrap"
            css={{ "&::-webkit-scrollbar": { display: "none" } }}
          >
            <Tab>All Machines</Tab>
            <Tab>Dry Grinding</Tab>
            <Tab>Wet Grinding</Tab>
            <Tab>Spice Grinding</Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                {machines?.map((machine) => (
                  <MachineCard
                    key={machine.id}
                    machine={machine}
                    onViewDetails={() => openDetails(machine)}
                  />
                ))}
              </SimpleGrid>
            </TabPanel>

            <TabPanel>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                {machines
                  .filter((m) => m.category === "Dry Grinding")
                  .map((machine) => (
                    <MachineCard
                      key={machine.id}
                      machine={machine}
                      onViewDetails={() => openDetails(machine)}
                    />
                  ))}
              </SimpleGrid>
            </TabPanel>

            <TabPanel>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                {machines
                  .filter((m) => m.category === "Wet Grinding")
                  .map((machine) => (
                    <MachineCard
                      key={machine.id}
                      machine={machine}
                      onViewDetails={() => openDetails(machine)}
                    />
                  ))}
              </SimpleGrid>
            </TabPanel>

            <TabPanel>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
                {machines
                  .filter((m) => m.category === "Spice Grinding")
                  .map((machine) => (
                    <MachineCard
                      key={machine.id}
                      machine={machine}
                      onViewDetails={() => openDetails(machine)}
                    />
                  ))}
              </SimpleGrid>
            </TabPanel>
          </TabPanels>
        </Tabs>

        {/* Machine Details Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>{selectedMachine?.name}</ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              {selectedMachine && (
                <VStack align="stretch" spacing={4}>
                  <Badge
                    colorScheme={selectedMachine.color}
                    fontSize="md"
                    alignSelf="flex-start"
                  >
                    {selectedMachine.category}
                  </Badge>
                  <Text fontSize="2xl" fontWeight="bold" color="green.600">
                    {selectedMachine.price}
                  </Text>
                  <Text>{selectedMachine.longDescription}</Text>

                  <Box>
                    <Heading size="sm" mb={2}>
                      Key Features:
                    </Heading>
                    <List spacing={1}>
                      {selectedMachine.features.map((feature, idx) => (
                        <ListItem key={idx}>
                          <ListIcon as={FaCheckCircle} color="green.500" />
                          {feature}
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box>
                    <Heading size="sm" mb={2}>
                      What Can You Grind?
                    </Heading>
                    <SimpleGrid columns={2} spacing={2}>
                      {selectedMachine.uses.map((use, idx) => (
                        <Text key={idx} fontSize="sm">
                          • {use}
                        </Text>
                      ))}
                    </SimpleGrid>
                  </Box>

                  <Button
                    as="a"
                    href="#contact"
                    colorScheme="primary"
                    mt={4}
                    onClick={onClose}
                  >
                    Inquire About This Machine
                  </Button>
                </VStack>
              )}
            </ModalBody>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

const MachineCard = ({ machine, onViewDetails }) => {
  return (
    <Box
      bg="white"
      borderRadius="xl"
      overflow="hidden"
      boxShadow="lg"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-8px)", boxShadow: "2xl" }}
    >
      <Box bg={`${machine.color}.50`} p={6} textAlign="center">
        <Icon as={machine.icon} boxSize={16} color={`${machine.color}.500`} />
      </Box>

      <Box p={5}>
        <Badge colorScheme={machine.color} mb={2}>
          {machine.category}
        </Badge>
        <Heading as="h3" size="md" mb={2}>
          {machine.name}
        </Heading>
        <Text fontSize="sm" color="gray.600" mb={3} noOfLines={2}>
          {machine.description}
        </Text>
        <Text fontSize="xl" fontWeight="bold" color="green.600" mb={3}>
          {machine.price}
        </Text>
        <Button
          size="sm"
          colorScheme={machine.color}
          variant="outline"
          onClick={onViewDetails}
          width="full"
        >
          View Details
        </Button>
      </Box>
    </Box>
  );
};

MachineCard.propTypes = {
  machine: PropTypes.shape({
    icon: PropTypes.elementType.isRequired,
    color: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
  }).isRequired,
  onViewDetails: PropTypes.func.isRequired,
};

export default Machines;
