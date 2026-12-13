// src/components/Nav.jsx
import React from "react";
import {
  Box,
  Image,
  Flex,
  HStack,
  useBreakpointValue,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Heading,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";
import logo from "../../images/logo.png";

const Nav = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box
      as="nav"
      bg="primary.500"
      px={4}
      py={2}
      boxShadow="md"
      position="sticky"
      top="0"
      zIndex="1000"
    >
      <Flex justify="space-between" align="center">
        {/* <Box onClick={() => handleScroll('hero')} cursor="pointer">
          <Image bg={'white'} borderRadius='20%' src={logo} boxSize={{ base: "40px", md: "50px" }} alt="Floor Mill Logo" />
        </Box> */}

        <Box>
          <Heading color={"white"} fontSize={{ base: "md", md: "xl" }}>
            Floor Miller
          </Heading>
        </Box>

        {!isMobile && (
          <HStack spacing={6}>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("hero");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Home
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("machines");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Machines
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("products");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Products
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("why-choose-us");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Why Choose Us
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("reviews");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Reviews
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("gallery");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Gallery
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("services");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Services
            </RouterLink>
            <RouterLink
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("contact");
              }}
              style={{ color: "white", fontSize: "lg", textDecoration: "none" }}
            >
              Contact
            </RouterLink>
          </HStack>
        )}

        {/* Mobile Menu */}
        {isMobile && (
          <Menu>
            <MenuButton
              as={IconButton}
              aria-label="Options"
              icon={<HamburgerIcon />}
              variant="outline"
              color="white"
              borderColor="white"
            />
            <MenuList bg="primary.500" border="none">
              <MenuItem
                onClick={() => handleScroll("hero")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Home
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("machines")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Machines
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("products")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Products
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("why-choose-us")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Why Choose Us
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("reviews")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Reviews
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("gallery")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Gallery
              </MenuItem>
              <MenuItem
                onClick={() => handleScroll("contact")}
                _hover={{ bg: "primary.600", color: "white" }}
              >
                Contact
              </MenuItem>
            </MenuList>
          </Menu>
        )}
      </Flex>
    </Box>
  );
};

export default Nav;
