// src/components/Gallery.jsx - Make sure this doesn't have RatingGroup
import  { useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Badge,
  VStack,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  IconButton,
  useDisclosure,
  Image as ChakraImage,
} from "@chakra-ui/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useCollection } from "./hooks/usecollection";
// import { getIcon } from "../utils/iconMap";
// ...
// Rest of your Gallery component remains the same as我之前提供的版本
// const galleryImages = [
//   {
//     id: 1,
//     title: "Atta Chakki Machine",
//     category: "Machines",
//     image: "../Images/atta_checky.jpeg",
//     description: "Professional dry grinding machine"
//   },
//   {
//     id: 2,
//     title: "Pulverizer in Action",
//     category: "Machines",
//     image: "../Images/masala_machine.jpeg",
//     description: "Grinding masalas to perfection"
//   },
//   {
//     id: 3,
//     title: "Dosa Grinder",
//     category: "Machines",
//     image: "../Images/dosa_batter.jpeg",
//     description: "Making smooth dosa batter"
//   },
//   {
//     id: 4,
//     title: "Fresh Jowar Grains",
//     category: "Products",
//     image: "../Images/jonalu.webp",
//     description: "Premium quality sorghum"
//   },
//   {
//     id: 5,
//     title: "Chilli Powder Machine",
//     category: "Machines",
//     image: "../Images/chilli_machine.jpeg",
//     description: "Spice grinding specialist"
//   },
//   {
//     id: 6,
//     title: "Ragi Grains",
//     category: "Products",
//     image: "../Images/rasam_machine.jpeg",
//     description: "Nutrient-rich finger millet"
//   },
//   {
//     id: 7,
//     title: "Customer at Store",
//     category: "Store",
//     image: "../Images/sell.jpeg",
//     description: "Happy customer buying grains"
//   },
//   {
//     id: 8,
//     title: "Fresh Grinding",
//     category: "Process",
//     image: "../Images/wheat.jpeg",
//     description: "Our machine in action"
//   }
// ];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const { data: galleryImages } = useCollection("galleryImages");
  // const Icon = getIcon(seed.iconName);
  // const { data: machines } = useCollection("machines");
  // const { data: seedsData } = useCollection("seedsData");
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  const openImage = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    onOpen();
  };
  
  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex =
      (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(galleryImages[prevIndex]);
  };

  return (
    <Box id="gallery" py={{ base: 8, md: 16 }} bg="gray.50">
      <Container maxW="6xl">
        <VStack spacing={4} mb={{ base: 8, md: 12 }}>
          <Badge
            colorScheme="purple"
            fontSize="md"
            px={3}
            py={1}
            borderRadius="full"
            >
            Our Gallery
          </Badge>
          <Heading as="h2" size={{ base: "xl", md: "2xl" }} textAlign="center">
            A Glimpse of Our Work
          </Heading>
          <Text textAlign="center" color="gray.600" maxW="2xl">
            See our machines in action and the quality products we offer
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
          {galleryImages.map((image, index) => (
            <GalleryCard
            key={image.id}
            image={image}
            onClick={() => openImage(image, index)}
            />
          ))}
        </SimpleGrid>

        {/* Lightbox Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="full" isCentered>
          <ModalOverlay bg="blackAlpha.900" />
          <ModalContent bg="transparent" boxShadow="none">
            <ModalCloseButton color="white" zIndex={1} />
            <Box
              position="relative"
              height="100vh"
              display="flex"
              alignItems="center"
              justifyContent="center"
              >
             {/* <Icon size={24} />; */}
              <IconButton
                icon={<FaChevronLeft />}
                position="absolute"
                left={4}
                zIndex={1}
                onClick={prevImage}
                colorScheme="whiteAlpha"
                aria-label="Previous"
                />

              <Box maxW="90vw" maxH="90vh">
                <ChakraImage
                  src={selectedImage?.image}
                  alt={selectedImage?.title}
                  maxH="80vh"
                  objectFit="contain"
                  mx="auto"
                  />
                <VStack mt={4} spacing={2}>
                  <Heading size="md" color="white">
                    {selectedImage?.title}
                  </Heading>
                  <Text color="gray.300">{selectedImage?.description}</Text>
                  <Badge colorScheme="purple">{selectedImage?.category}</Badge>
                </VStack>
              </Box>

              <IconButton
                icon={<FaChevronRight />}
                position="absolute"
                right={4}
                zIndex={1}
                onClick={nextImage}
                colorScheme="whiteAlpha"
                aria-label="Next"
                />
            </Box>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

const GalleryCard = ({ image, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Box
    position="relative"
    borderRadius="xl"
    overflow="hidden"
    cursor="pointer"
    onClick={onClick}
      height="250px"
      bg="gray.200"
      >
      <ChakraImage
        src={image.image}
        // src={image.image.startsWith('http') ? image.image : process.env.PUBLIC_URL + image.image}
        alt={image.title}
        width="100%"
        height="100%"
        objectFit="cover"
        transition="transform 0.3s"
        _hover={{ transform: "scale(1.05)" }}
        fallbackSrc="https://via.placeholder.com/400x300?text=Loading..."
        onLoad={() => setIsLoaded(true)}
        opacity={isLoaded ? 1 : 0}
        // transition="opacity 0.3s"
        />
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        bg="linear-gradient(to top, black, transparent)"
        p={4}
        transform="translateY(100%)"
        transition="transform 0.3s"
        _groupHover={{ transform: "translateY(0)" }}
      >
        <Text color="white" fontWeight="bold">
          {image.title}
        </Text>
        <Text fontSize="sm" color="gray.200">
          {image.category}
        </Text>
      </Box>
    </Box>
  );
};

GalleryCard.propTypes = {
  image: PropTypes.shape({
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

export default Gallery;
