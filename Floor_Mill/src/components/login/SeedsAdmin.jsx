// src/components/admin/SeedsAdmin.jsx
import { useState } from "react";
import {
  Box, Heading, Table, Thead, Tbody, Tr, Th, Td, Button, HStack,
  useToast, Spinner, useDisclosure,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody,
  ModalFooter, ModalCloseButton, FormControl, FormLabel, Input,
  SimpleGrid,
} from "@chakra-ui/react";
// import { useCollection } from "../../hooks/useCollection";
import TagsInput from "./TagsInput";
// import ImageUpload from "./ImageUpload";
import { useCollection } from "../hooks/usecollection";
import ImageUpload from "./ImageUpload";

const empty = {
  name: "", botanical: "", pricePerKg: "", benefits: [], uses: [],
  image: "", color: "green", iconName: "leaf",
};

const ICON_OPTIONS = ["leaf", "heartbeat", "fire", "seedling", "industry", "utensils"];

export default function SeedsAdmin() {
  const { data, loading, update, create, remove } = useCollection("seedsData");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [current, setCurrent] = useState(null);
  const toast = useToast();

  const openCreate = () => { setCurrent({ ...empty }); onOpen(); };
  const openEdit = (s) => { setCurrent({ ...s }); onOpen(); };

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
    if (!confirm("Delete this seed?")) return;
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
        <Heading size="lg">Seeds / Grains</Heading>
        <Button colorScheme="blue" onClick={openCreate}>+ Add Seed</Button>
      </HStack>

      <Box bg="white" borderRadius="lg" borderWidth={1} overflowX="auto">
        <Table size="sm">
          <Thead>
            <Tr>
              <Th>Image</Th><Th>Name</Th><Th>Botanical</Th><Th>Price/kg</Th><Th>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.map((s) => (
              <Tr key={s.id}>
                <Td>
                  {s.image && <img src={s.image} alt={s.name}
                    style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 6 }} />}
                </Td>
                <Td>{s.name}</Td>
                <Td><em>{s.botanical}</em></Td>
                <Td>{s.pricePerKg}</Td>
                <Td>
                  <HStack>
                    <Button size="xs" colorScheme="blue" onClick={() => openEdit(s)}>Edit</Button>
                    <Button size="xs" colorScheme="red" variant="outline" onClick={() => del(s.id)}>Delete</Button>
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} size="3xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{current?.id ? "Edit Seed" : "Add Seed"}</ModalHeader>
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
                  <FormLabel>Botanical Name</FormLabel>
                  <Input value={current.botanical}
                         onChange={(e) => setCurrent({ ...current, botanical: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Price per kg</FormLabel>
                  <Input value={current.pricePerKg}
                         onChange={(e) => setCurrent({ ...current, pricePerKg: e.target.value })} />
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
                  <FormLabel>Benefits</FormLabel>
                  <TagsInput value={current.benefits}
                             onChange={(v) => setCurrent({ ...current, benefits: v })} />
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