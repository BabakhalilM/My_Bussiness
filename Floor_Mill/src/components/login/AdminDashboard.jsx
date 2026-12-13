// src/components/admin/AdminLayout.jsx
// import  from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Box, Flex, Heading, HStack, Button, Container,
} from "@chakra-ui/react";

const links = [
  { to: "/admin/dashboard/gallery", label: "Gallery" },
  { to: "/admin/dashboard/machines", label: "Machines" },
  { to: "/admin/dashboard/seeds", label: "Seeds" },
  { to: "/admin/dashboard/reviews", label: "Reviews" },
  { to: "/admin/dashboard/services", label: "Services" }
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminAuth");
    navigate("/admin");
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Box bg="white" borderBottomWidth={1} px={4} py={3}>
        <Flex align="center" justify="space-between">
          <Heading size="md">Admin Dashboard</Heading>
          <HStack spacing={2}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to}>
                {({ isActive }) => (
                  <Button
                    size="sm"
                    variant={isActive ? "solid" : "ghost"}
                    colorScheme={isActive ? "blue" : "gray"}
                  >
                    {l.label}
                  </Button>
                )}
              </NavLink>
            ))}
            <Button size="sm" colorScheme="red" variant="outline" onClick={logout}>
              Logout
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Container maxW="container.xl" py={6}>
        <Outlet />
      </Container>
    </Box>
  );
}