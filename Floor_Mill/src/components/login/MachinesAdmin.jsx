// src/components/admin/MachinesAdmin.jsx
import  { useState } from "react";
import {
  Box, Heading, Table, Thead, Tbody, Tr, Th, Td, Button, HStack,
  useToast, Spinner, useDisclosure,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody,
  ModalFooter, ModalCloseButton, FormControl, FormLabel, Input,
  Textarea, SimpleGrid,
} from "@chakra-ui/react";
// import { useCollection } from "../../hooks/useCollection";
import ImageUpload from "./ImageUpload";
import { useCollection } from "../hooks/usecollection";
import TagsInput from "./TagsInput";

const empty = {
  name: "", category: "", price: "", description: "", longDescription: "",
  features: [], uses: [], image: "", color: "blue", iconName: "industry",
};

const ICON_OPTIONS = ["industry", "utensils", "seedling", "fire", "leaf", "heartbeat"];

export default function MachinesAdmin() {
  const { data, loading, update, create, remove } = useCollection("machines");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [current, setCurrent] = useState(null);
  const toast = useToast();

  const openCreate = () => { setCurrent({ ...empty }); onOpen(); };
  const openEdit = (m) => { setCurrent({ ...m }); onOpen(); };

  const save = async () => {
    try {
      if (current.id) await update(current.id, current);
      else await create(current);
      toast({ title: "Saved", status: "success", duration: 2000 });
      onClose();
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  const del = async (id) => {
    if (!confirm("Delete this machine?")) return;
    try {
      await remove(id);
      toast({ title: "Deleted", status: "success", duration: 2000 });
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  if (loading) return <Spinner />;

  return (
    <Box>
      <HStack justify="space-between" mb={4}>
        <Heading size="lg">Machines</Heading>
        <Button colorScheme="blue" onClick={openCreate}>+ Add Machine</Button>
      </HStack>

      <Box bg="white" borderRadius="lg" borderWidth={1} overflowX="auto">
        <Table size="sm">
          <Thead>
            <Tr>
              <Th>Image</Th><Th>Name</Th><Th>Category</Th><Th>Price</Th><Th>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.map((m) => (
              <Tr key={m.id}>
                <Td>
                  {m.image && <img src={m.image} alt={m.name}
                    style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 6 }} />}
                </Td>
                <Td>{m.name}</Td>
                <Td>{m.category}</Td>
                <Td>{m.price}</Td>
                <Td>
                  <HStack>
                    <Button size="xs" colorScheme="blue" onClick={() => openEdit(m)}>Edit</Button>
                    <Button size="xs" colorScheme="red" variant="outline" onClick={() => del(m.id)}>Delete</Button>
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} size="4xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{current?.id ? "Edit Machine" : "Add Machine"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {current && (
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Name</FormLabel>
                  <Input value={current.name}
                         onChange={(e) => setCurrent({ ...current, name: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Category</FormLabel>
                  <Input value={current.category}
                         onChange={(e) => setCurrent({ ...current, category: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Price</FormLabel>
                  <Input value={current.price}
                         onChange={(e) => setCurrent({ ...current, price: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Icon</FormLabel>
                  <select value={current.iconName}
                          onChange={(e) => setCurrent({ ...current, iconName: e.target.value })}
                          style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #CBD5E0" }}>
                    {ICON_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </FormControl>
                <FormControl gridColumn="1 / -1">
                  <FormLabel>Short Description</FormLabel>
                  <Input value={current.description}
                         onChange={(e) => setCurrent({ ...current, description: e.target.value })} />
                </FormControl>
                <FormControl gridColumn="1 / -1">
                  <FormLabel>Long Description</FormLabel>
                  <Textarea value={current.longDescription}
                            onChange={(e) => setCurrent({ ...current, longDescription: e.target.value })} />
                </FormControl>
                <FormControl gridColumn="1 / -1">
                  <FormLabel>Features</FormLabel>
                  <TagsInput value={current.features}
                             onChange={(v) => setCurrent({ ...current, features: v })} />
                </FormControl>
                <FormControl gridColumn="1 / -1">
                  <FormLabel>Uses</FormLabel>
                  <TagsInput value={current.uses}
                             onChange={(v) => setCurrent({ ...current, uses: v })} />
                </FormControl>
                <FormControl gridColumn="1 / -1">
                  <FormLabel>Image</FormLabel>
                  <ImageUpload value={current.image}
                               onChange={(url) => setCurrent({ ...current, image: url })} />
                </FormControl>
              </SimpleGrid>
            )}
          </ModalBody>
          <ModalFooter>
            <Button mr={3} onClick={onClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={save}>Save</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}