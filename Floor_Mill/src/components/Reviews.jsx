// src/components/Reviews.jsx
import React, { useState, useMemo } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Avatar,
  HStack,
  Icon,
  Badge,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  useToast,
  Spinner,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import {
  FaQuoteLeft,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaUser,
} from "react-icons/fa";
import { useCollection } from "./hooks/usecollection";
// ✅ FIX 1: correct case-sensitive path
// import { useCollection } from "../hooks/useCollection";

// ---------- Star components (unchanged) ----------
const StarRating = ({
  rating,
  onRatingChange,
  size = "md",
  interactive = false,
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const starSize = size === "sm" ? 4 : size === "lg" ? 8 : 6;

  const renderStar = (starValue) => {
    const active = hoverRating || rating;
    const isFilled = starValue <= active;
    const isHalf = !isFilled && starValue - 0.5 <= active;
    if (isHalf) return <FaStarHalfAlt size={starSize} />;
    return isFilled ? <FaStar size={starSize} /> : <FaRegStar size={starSize} />;
  };

  return (
    <HStack spacing={1}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Box
          key={star}
          as={interactive ? "button" : "div"}
          onClick={() => interactive && onRatingChange?.(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          cursor={interactive ? "pointer" : "default"}
          color="yellow.400"
          transition="all 0.2s"
          _hover={interactive ? { transform: "scale(1.1)" } : {}}
        >
          {renderStar(star)}
        </Box>
      ))}
    </HStack>
  );
};

const DisplayStars = ({ rating = 0 }) => {
  // ✅ FIX 5b: guard against undefined / NaN
  const safe = Number.isFinite(rating) ? rating : 0;
  const fullStars = Math.floor(safe);
  const hasHalfStar = safe % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <HStack spacing={0.5}>
      {[...Array(fullStars)].map((_, i) => (
        <Icon key={`full-${i}`} as={FaStar} color="yellow.400" boxSize={4} />
      ))}
      {hasHalfStar && (
        <Icon as={FaStarHalfAlt} color="yellow.400" boxSize={4} />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Icon
          key={`empty-${i}`}
          as={FaRegStar}
          color="yellow.400"
          boxSize={4}
        />
      ))}
    </HStack>
  );
};

// ---------- Review Card ----------
const ReviewCard = ({ review }) => (
  <Box p={6} bg="gray.50" borderRadius="xl" position="relative">
    <Icon
      as={FaQuoteLeft}
      position="absolute"
      top={4}
      right={4}
      color="gray.300"
      boxSize={6}
    />
    <HStack mb={4}>
      <Avatar name={review.name} size="md" />
      <Box>
        <Text fontWeight="bold">{review.name}</Text>
        <Text fontSize="sm" color="gray.500">
          {review.location || "Anonymous"} •{" "}
          {review.date ? new Date(review.date).toLocaleDateString() : ""}
        </Text>
      </Box>
    </HStack>

    <Box mb={2}>
      <DisplayStars rating={review.rating} />
    </Box>

    <HStack mb={2} flexWrap="wrap">
      {review.product && (
        <Badge colorScheme="blue" size="sm">
          {review.product}
        </Badge>
      )}
      {review.verified && (
        <Badge colorScheme="green" size="sm">
          Verified Purchase
        </Badge>
      )}
    </HStack>

    <Text color="gray.700">{review.comment}</Text>
  </Box>
);

// ---------- Main Component ----------
const Reviews = () => {
  const {
    data: reviews,
    loading,
    error,
    create,
  } = useCollection("reviews");

  // ✅ FIX 8: load machines too, so the product dropdown stays in sync
  const { data: machines } = useCollection("machines");

  const [newReview, setNewReview] = useState({
    name: "",
    location: "",
    rating: 5,
    comment: "",
    product: "",
  });
  const [submitting, setSubmitting] = useState(false); // ✅ FIX 7
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  // ✅ FIX 5: safe average
  const averageRating = useMemo(() => {
    if (!reviews.length) return "0.0";
    const sum = reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  // rating distribution
  const ratingDistribution = useMemo(() => {
    const dist = [0, 0, 0, 0, 0];
    reviews.forEach((r) => {
      const idx = Math.floor(Number(r.rating) || 0) - 1;
      if (idx >= 0 && idx < 5) dist[idx]++;
    });
    return dist;
  }, [reviews]);

  const handleSubmitReview = async () => {
    if (!newReview.name.trim() || !newReview.comment.trim()) {
      toast({
        title: "Please fill all fields",
        description: "Name and comment are required.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setSubmitting(true);
    try {
      // ✅ FIX 2 & 3: always CREATE (never update a nonexistent id).
      // Backend assigns the real id. No localStorage duplicate.
      await create({
        ...newReview,
        date: new Date().toISOString().split("T")[0],
        verified: false,
      });

      toast({
        title: "Thank you for your review!",
        description: "Your feedback helps others make better decisions.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      // ✅ FIX 4: reset + close exactly once
      setNewReview({
        name: "",
        location: "",
        rating: 5,
        comment: "",
        product: "",
      });
      onClose();
    } catch (err) {
      toast({
        title: "Could not submit review",
        description: err.message,
        status: "error",
        duration: 3000,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box id="reviews" py={{ base: 8, md: 16 }} bg="white">
      <Container maxW="6xl">
        <VStack spacing={4} mb={{ base: 8, md: 12 }}>
          <Badge colorScheme="yellow" fontSize="md" px={3} py={1} borderRadius="full">
            Customer Reviews
          </Badge>
          <Heading as="h2" size={{ base: "xl", md: "2xl" }} textAlign="center">
            What Our Customers Say
          </Heading>

          {/* Rating summary */}
          <HStack
            spacing={8}
            bg="gray.50"
            p={6}
            borderRadius="2xl"
            mt={4}
            flexWrap="wrap"
            justifyContent="center"
            w="full"
          >
            <VStack spacing={1}>
              <Text fontSize="4xl" fontWeight="bold" color="blue.500">
                {averageRating}
              </Text>
              <DisplayStars rating={parseFloat(averageRating)} />
              <Text fontSize="sm" color="gray.600">
                Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}
              </Text>
            </VStack>

            <Box flex={1} minW="200px">
              {[...ratingDistribution].reverse().map((count, index) => {
                const starCount = 5 - index;
                const percentage =
                  reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                return (
                  <HStack key={starCount} spacing={2} mb={1}>
                    <Text fontSize="xs" width="35px">
                      {starCount} ★
                    </Text>
                    <Box flex={1} bg="gray.200" borderRadius="full" overflow="hidden">
                      <Box
                        h="8px"
                        bg="yellow.400"
                        width={`${percentage}%`}
                        borderRadius="full"
                        transition="width 0.3s"
                      />
                    </Box>
                    <Text fontSize="xs" width="35px">
                      {count}
                    </Text>
                  </HStack>
                );
              })}
            </Box>
          </HStack>
        </VStack>

        {/* Loading / error / list */}
        {loading ? (
          <VStack py={10}>
            <Spinner size="lg" />
            <Text color="gray.500">Loading reviews…</Text>
          </VStack>
        ) : error ? (
          <Alert status="error" borderRadius="md" mb={6}>
            <AlertIcon />
            Could not load reviews: {error}
          </Alert>
        ) : reviews.length === 0 ? (
          <Text textAlign="center" color="gray.500" mb={6}>
            No reviews yet. Be the first to share your experience!
          </Text>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} mb={8}>
            {reviews.slice(0, 4).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </SimpleGrid>
        )}

        <VStack spacing={4}>
          <Button
            size="lg"
            colorScheme="blue"
            onClick={onOpen}
            leftIcon={<FaUser />}
          >
            Write a Review
          </Button>
          <Text fontSize="sm" color="gray.500">
            Your feedback helps us serve you better
          </Text>
        </VStack>

        {/* Review Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Share Your Experience</ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Your Name</FormLabel>
                  <Input
                    placeholder="Enter your name"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, name: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Location</FormLabel>
                  <Input
                    placeholder="City/District"
                    value={newReview.location}
                    onChange={(e) =>
                      setNewReview({ ...newReview, location: e.target.value })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Product Purchased</FormLabel>
                  <Select
                    placeholder="Select product"
                    value={newReview.product}
                    onChange={(e) =>
                      setNewReview({ ...newReview, product: e.target.value })
                    }
                  >
                    {/* ✅ FIX 8: pull from machines + hardcoded fallback */}
                    {(machines || []).map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                    <option>Grains &amp; Seeds</option>
                  </Select>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Rating</FormLabel>
                  <StarRating
                    rating={newReview.rating}
                    onRatingChange={(rating) =>
                      setNewReview({ ...newReview, rating })
                    }
                    size="lg"
                    interactive={true}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Your Review</FormLabel>
                  <Textarea
                    placeholder="Share your experience with our products/services..."
                    rows={4}
                    value={newReview.comment}
                    onChange={(e) =>
                      setNewReview({ ...newReview, comment: e.target.value })
                    }
                  />
                </FormControl>

                <Button
                  colorScheme="blue"
                  onClick={handleSubmitReview}
                  width="full"
                  isLoading={submitting}
                  loadingText="Submitting"
                >
                  Submit Review
                </Button>
              </VStack>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

export default Reviews;