// src/components/FeedbackSection.jsx
import { useState, useEffect } from 'react';
import { Box, Heading, VStack, Textarea, Button, useToast, Avatar, HStack, Text } from '@chakra-ui/react';

const FeedbackSection = () => {
  const [feedback, setFeedback] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const toast = useToast();

  // Load saved feedbacks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('customerFeedbacks');
    if (saved) {
      setFeedbacks(JSON.parse(saved));
    }
  }, []);

  const submitFeedback = () => {
    if (!feedback.trim()) {
      toast({ title: 'Please enter your feedback', status: 'warning' });
      return;
    }

    const newFeedback = {
      id: Date.now(),
      text: feedback,
      date: new Date().toLocaleDateString(),
      customerName: 'Customer' // You can add name field
    };

    const updated = [newFeedback, ...feedbacks].slice(0, 10); // Keep last 10
    setFeedbacks(updated);
    localStorage.setItem('customerFeedbacks', JSON.stringify(updated));
    setFeedback('');
    
    toast({ title: 'Thank you for your feedback!', status: 'success' });
  };

  return (
    <Box bg="white" p={6} borderRadius="lg" mt={8}>
      <Heading size="lg" mb={4}>Customer Feedback</Heading>
      
      <Box mb={6}>
        <Textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Share your experience with our machines and services..."
          rows={3}
          mb={3}
        />
        <Button onClick={submitFeedback} colorScheme="blue">
          Submit Feedback
        </Button>
      </Box>

      <VStack spacing={4} align="stretch">
        {feedbacks.map(fb => (
          <Box key={fb.id} p={4} bg="gray.50" borderRadius="md">
            <HStack mb={2}>
              <Avatar size="sm" name={fb.customerName} />
              <Text fontWeight="bold">{fb.customerName}</Text>
              <Text fontSize="sm" color="blue.500">{fb.date}</Text>
            </HStack>
            <Text>{fb.text}</Text>
          </Box>
        ))}
        {feedbacks.length === 0 && (
          <Text color="blue.500" textAlign="center">No feedback yet. Be the first to share!</Text>
        )}
      </VStack>
    </Box>
  );
};

export default FeedbackSection;