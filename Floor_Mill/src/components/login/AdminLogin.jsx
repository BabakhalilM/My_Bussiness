// src/components/login/AdminLogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Button, Input, VStack, Heading, Text, useToast, Container,
} from "@chakra-ui/react";

const API = "http://localhost:5000/api";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Login failed");

      localStorage.setItem("adminToken", body.token);
      localStorage.setItem("adminAuth", "true");
      toast({ title: "Welcome!", status: "success", duration: 2000 });
      navigate("/admin/dashboard/gallery");
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Container maxW="sm" mt={20}>
      <Box borderWidth={1} borderRadius="lg" p={6} boxShadow="md">
        <Heading size="md" mb={4}>Admin Login</Heading>
        <form onSubmit={submit}>
          <VStack spacing={4}>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <Button colorScheme="blue" type="submit" isLoading={busy} w="100%">
              Login
            </Button>
            <Text fontSize="sm" color="gray.500">
              Enter the admin password to continue
            </Text>
          </VStack>
        </form>
      </Box>
    </Container>
  );
}