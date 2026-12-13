// src/components/Products.jsx
import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Badge,
  HStack,
  Icon,
  Button,
  useToast,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import {
  FaShoppingCart,
  FaWeightHanging,
  FaLeaf,
  FaHeartbeat,
} from "react-icons/fa";
import { useCollection } from "./hooks/usecollection";

const Products = () => {
  const [quantities, setQuantities] = useState({});
  const [isVisible, setIsVisible] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const toast = useToast();
  const { data: seedsData } = useCollection("seedsData");

  useEffect(() => {
    // Initialize quantities
    const initialQuantities = {};
    seedsData.forEach((seed) => {
      initialQuantities[seed.id] = 1;
    });
    setQuantities(initialQuantities);
  }, []);

  const updateQuantity = (id, value) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleInquiry = (product) => {
    setSelectedProduct(product);
    onOpen();
  };

  const sendInquiry = () => {
    // Since it's offline-only, we'll store the inquiry in localStorage
    const inquiry = {
      id: Date.now(),
      product: selectedProduct.name,
      quantity: quantities[selectedProduct.id],
      date: new Date().toLocaleDateString(),
      status: "pending",
    };

    const existingInquiries = JSON.parse(
      localStorage.getItem("productInquiries") || "[]",
    );
    existingInquiries.push(inquiry);
    localStorage.setItem("productInquiries", JSON.stringify(existingInquiries));

    toast({
      title: "Inquiry Submitted!",
      description: `We've received your inquiry for ${selectedProduct.name}. Visit our store for purchase.`,
      status: "success",
      duration: 5000,
      isClosable: true,
    });

    onClose();
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 5000);
  };

  return (
    <Box id="products" py={{ base: 8, md: 16 }} bg="white">
      <Container maxW="6xl">
        <VStack spacing={4} mb={{ base: 8, md: 12 }}>
          <Badge
            colorScheme="green"
            fontSize="md"
            px={3}
            py={1}
            borderRadius="full"
          >
            Fresh Grains & Seeds
          </Badge>
          <Heading as="h2" size={{ base: "xl", md: "2xl" }} textAlign="center">
            Premium Quality Grains
          </Heading>
          <Text textAlign="center" color="gray.600" maxW="2xl">
            We sell high-quality traditional grains perfect for your daily
            cooking needs. Available in bulk quantities at your local store.
          </Text>
        </VStack>

        <Alert status="info" mb={8} borderRadius="lg">
          <AlertIcon />
          <Box flex="1">
            <AlertTitle>Offline Store Only</AlertTitle>
            <AlertDescription display="block">
              We are a local offline store. No delivery service. Please visit us
              in person for purchases.
            </AlertDescription>
            <Box size="sm" color="gray.600">
              Prices may vary based on quality and season
            </Box>
          </Box>
        </Alert>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8}>
          {seedsData.map((seed) => (
            <ProductCard
              key={seed.id}
              product={seed}
              quantity={quantities[seed.id]}
              onQuantityChange={(value) => updateQuantity(seed.id, value)}
              onInquiry={() => handleInquiry(seed)}
            />
          ))}
        </SimpleGrid>

        {/* Inquiry Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Confirm Your Inquiry</ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              {selectedProduct && (
                <VStack spacing={4} align="stretch">
                  <Text>
                    <strong>Product:</strong> {selectedProduct.name}
                  </Text>
                  <Text>
                    <strong>Quantity:</strong> {quantities[selectedProduct.id]}{" "}
                    kg
                  </Text>
                  <Text>
                    <strong>Estimated Price:</strong> ₹
                    {parseInt(
                      quantities[selectedProduct.id] *
                        parseFloat(selectedProduct.pricePerKg.replace("₹", "")),
                    )}
                  </Text>
                  <Alert status="warning" borderRadius="md">
                    <AlertIcon />
                    This is an offline store. Please visit our physical location
                    for purchase.
                  </Alert>
                  <Button
                    colorScheme="green"
                    onClick={sendInquiry}
                    leftIcon={<FaShoppingCart />}
                  >
                    Confirm & Visit Store
                  </Button>
                </VStack>
              )}
            </ModalBody>
          </ModalContent>
        </Modal>

        {/* Toast Notification for offline purchase reminder */}
        {isVisible && (
          <Box
            position="fixed"
            bottom="20px"
            right="20px"
            zIndex={1000}
            animation="slideIn 0.3s ease-out"
          >
            <Alert status="warning" borderRadius="lg" boxShadow="lg">
              <AlertIcon />
              <Box>
                <AlertTitle>Offline Store Only!</AlertTitle>
                <AlertDescription>
                  Please visit our physical store for purchase. No delivery
                  available.
                </AlertDescription>
              </Box>
            </Alert>
          </Box>
        )}

        <style>{`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}</style>
      </Container>
    </Box>
  );
};

const ProductCard = ({ product, quantity, onQuantityChange, onInquiry }) => {
  return (
    <Box
      borderWidth="1px"
      borderRadius="xl"
      overflow="hidden"
      bg="white"
      boxShadow="md"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-5px)", boxShadow: "xl" }}
      position="relative"
    >
      <Box bg={`${product.color}.50`} p={6} textAlign="center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{ maxWidth: "100%", maxHeight: "100%" }}
          />
        ) : (
          <Icon as={product.icon} boxSize={12} color={`${product.color}.500`} />
        )}
      </Box>

      <Box p={5}>
        <Heading as="h3" size="md" mb={1}>
          {product.name}
        </Heading>
        <Text fontSize="xs" color="gray.500" mb={3} fontStyle="italic">
          {product.botanical}
        </Text>

        <HStack justify="space-between" mb={3}>
          <Badge colorScheme={product.color} fontSize="md" px={2} py={1}>
            {product.pricePerKg} / kg
          </Badge>
          <HStack>
            <Icon as={FaWeightHanging} color="gray.500" boxSize={3} />
            <Text fontSize="xs" color="gray.500">
              Bulk available
            </Text>
          </HStack>
        </HStack>

        <Box mb={4}>
          <Text fontSize="sm" fontWeight="bold" mb={2}>
            Health Benefits:
          </Text>
          {product.benefits.slice(0, 2).map((benefit, idx) => (
            <Text key={idx} fontSize="xs" color="gray.600">
              ✓ {benefit}
            </Text>
          ))}
        </Box>

        <HStack mb={4}>
          <NumberInput
            size="sm"
            value={quantity}
            min={1}
            max={100}
            onChange={(value) => onQuantityChange(parseInt(value) || 1)}
            width="100px"
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
          <Text fontSize="sm">kg</Text>
        </HStack>

        <Button
          colorScheme={product.color}
          size="sm"
          width="full"
          onClick={onInquiry}
          leftIcon={<FaShoppingCart />}
        >
          Inquire at Store
        </Button>
      </Box>
    </Box>
  );
};

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  quantity: PropTypes.number.isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  onInquiry: PropTypes.func.isRequired,
};

export default Products;
