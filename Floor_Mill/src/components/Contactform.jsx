import React, { useState } from 'react';
import { Box, Button, FormControl, FormLabel, Heading, Input, Textarea, useToast } from '@chakra-ui/react';
import axios from 'axios';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const toast = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      if(response.status === 200){
        toast({
          title: 'Feedback sent.',
          description: "We've received your feedback.",
          status: 'success',
          duration: 5000,
          isClosable: true,
        });
        setFormData({ name: '', email: '', message: '' }); // Clear the form
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send feedback.',error: error.message,
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Box maxW="500px" mx="auto" mt={8} p={4} borderWidth="1px" borderRadius="lg" boxShadow="lg">
        <Heading align={'center'}>Feedback Form</Heading>
      <form onSubmit={handleSubmit}>
        <FormControl id="name" isRequired>
          <FormLabel>Name</FormLabel>
          <Input
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
          />
        </FormControl>

        <FormControl id="email" isRequired mt={4}>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
          />
        </FormControl>

        <FormControl id="message" isRequired mt={4}>
          <FormLabel>Message</FormLabel>
          <Textarea
            name="message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
          />
        </FormControl>

        <Button mt={6} colorScheme="teal" type="submit" width="full">
          Send Feedback
        </Button>
      </form>
    </Box>
  );
};

export default ContactForm;
