// Footer.js
import React from 'react';
import { Box, Container, Stack, Text, Link, IconButton, useColorModeValue } from '@chakra-ui/react';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <Box
      bg={useColorModeValue('gray.100', 'gray.900')}
      color={useColorModeValue('gray.700', 'gray.200')}
      py={4}
      px={8}
      mt={8}
    >
      <Container as={Stack} maxW={'6xl'} py={4} spacing={4} justify={'center'} align={'center'}>
        {/* Main Links */}
        <Stack direction={'row'} spacing={6}>
          
          <Link to="/home">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact Us</Link>
        </Stack>

        {/* Social Media Links */}
        <Stack direction={'row'} spacing={6}>
          <IconButton
            as="a"
            href="https://facebook.com"
            aria-label="Facebook"
            icon={<FaFacebook />}
            variant="ghost"
            size="lg"
            isRound
          />
          <IconButton
            as="a"
            href="https://twitter.com"
            aria-label="Twitter"
            icon={<FaTwitter />}
            variant="ghost"
            size="lg"
            isRound
          />
          <IconButton
            as="a"
            href="https://linkedin.com"
            aria-label="LinkedIn"
            icon={<FaLinkedin />}
            variant="ghost"
            size="lg"
            isRound
          />
          <IconButton
            as="a"
            href="https://github.com"
            aria-label="Github"
            icon={<FaGithub />}
            variant="ghost"
            size="lg"
            isRound
          />
        </Stack>
      </Container>

      {/* Footer Copyright */}
      <Box borderTopWidth={1} borderStyle={'solid'} borderColor={useColorModeValue('gray.200', 'gray.700')} py={4}>
        <Container maxW={'6xl'} display={'flex'} justifyContent={'center'} alignItems={'center'}>
          <Text>© {new Date().getFullYear()} Floor Mill. All rights reserved.</Text>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;
