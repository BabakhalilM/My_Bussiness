// src/components/admin/GrindServicesAdmin.jsx
import React, { useState } from "react";
import {
  Box, Heading, Button, HStack, VStack, Text, useToast, Spinner,
  useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel,
  Input, SimpleGrid, IconButton, Divider, Select, Accordion,
  AccordionItem, AccordionButton, AccordionPanel, AccordionIcon,
  Badge, Flex,
} from "@chakra-ui/react";
import { AddIcon, DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useCollection } from "../hooks/usecollection";

const ICON_OPTIONS = ["seedling", "utensils", "heartbeat", "fire", "leaf", "industry"];
const COLOR_OPTIONS = ["orange", "green", "red", "purple", "blue", "yellow"];

const emptyGroup = {
  category: "",
  iconName: "seedling",
  color: "green",
  items: [{ input: "", output: "", note: "" }],
};

export default function GrindServicesAdmin() {
  const { data, loading, update, create, remove } = useCollection("grindServices");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [current, setCurrent] = useState(null); // null = create mode
  const toast = useToast();

  const openCreate = () => {
    setCurrent({ ...emptyGroup, items: [{ input: "", output: "", note: "" }] });
    onOpen();
  };

  const openEdit = (group) => {
    // deep clone so we don't mutate state
    setCurrent(JSON.parse(JSON.stringify(group)));
    onOpen();
  };

  const save = async () => {
    try {
      // filter empty rows
      const cleaned = {
        ...current,
        items: (current.items || []).filter(
          (it) => it.input.trim() || it.output.trim()
        ),
      };
      if (!cleaned.category.trim()) throw new Error("Category name required");

      if (cleaned.id) {
        await update(cleaned.id, cleaned);
      } else {
        await create(cleaned);
      }
      toast({ title: "Saved", status: "success", duration: 2000 });
      onClose();
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  const delGroup = async (id) => {
    if (!confirm("Delete this entire category?")) return;
    try {
      await remove(id);
      toast({ title: "Deleted", status: "success", duration: 2000 });
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  // ----- item helpers (edit current.items) -----
  const setItemField = (index, field, value) => {
    const items = [...current.items];
    items[index] = { ...items[index], [field]: value };
    setCurrent({ ...current, items });
  };
  const addItem = () => {
    setCurrent({
      ...current,
      items: [...current.items, { input: "", output: "", note: "" }],
    });
  };
  const removeItem = (index) => {
    setCurrent({
      ...current,
      items: current.items.filter((_, i) => i !== index),
    });
  };

  if (loading) return <Spinner />;

  return (
    <Box>
      <HStack justify="space-between" mb={4}>
        <Heading size="lg">Grind Services</Heading>
        <Button colorScheme="blue" leftIcon={<AddIcon />} onClick={openCreate}>
          Add Category
        </Button>
      </HStack>

      <Accordion allowMultiple defaultIndex={[0]}>
        {data.map((group) => (
          <AccordionItem key={group.id} mb={3} borderWidth={1} borderRadius="lg">
            <AccordionButton _hover={{ bg: "gray.50" }}>
              <Box flex="1" textAlign="left">
                <Badge colorScheme={group.color || "gray"} mr={3}>
                  {group.iconName}
                </Badge>
                <Text as="span" fontWeight="bold">
                  {group.category}
                </Text>
                <Text as="span" ml={2} color="gray.500" fontSize="sm">
                  ({(group.items || []).length} items)
                </Text>
              </Box>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pb={4}>
              <VStack align="stretch" spacing={2}>
                {(group.items || []).map((item, i) => (
                  <Flex
                    key={i}
                    gap={2}
                    align="center"
                    borderWidth={1}
                    borderRadius="md"
                    p={2}
                  >
                    <Box flex="1">
                      <Text fontSize="xs" color="gray.500">Input</Text>
                      <Text fontWeight="medium">{item.input}</Text>
                    </Box>
                    <Text color="gray.400">→</Text>
                    <Box flex="1">
                      <Text fontSize="xs" color="gray.500">Output</Text>
                      <Text fontWeight="medium">{item.output}</Text>
                    </Box>
                    <Box flex="1">
                      <Text fontSize="xs" color="gray.500">Note</Text>
                      <Text fontSize="sm" color="gray.600">{item.note}</Text>
                    </Box>
                  </Flex>
                ))}
                <HStack justify="flex-end" pt={2}>
                  <Button
                    size="sm"
                    colorScheme="blue"
                    leftIcon={<EditIcon />}
                    onClick={() => openEdit(group)}
                  >
                    Edit Category
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    leftIcon={<DeleteIcon />}
                    onClick={() => delGroup(group.id)}
                  >
                    Delete
                  </Button>
                </HStack>
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="3xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {current?.id ? "Edit Category" : "Add Category"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {current && (
              <VStack align="stretch" spacing={4}>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={3}>
                  <FormControl isRequired>
                    <FormLabel>Category Name</FormLabel>
                    <Input
                      value={current.category}
                      onChange={(e) =>
                        setCurrent({ ...current, category: e.target.value })
                      }
                      placeholder="e.g. Flours"
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Icon</FormLabel>
                    <Select
                      value={current.iconName}
                      onChange={(e) =>
                        setCurrent({ ...current, iconName: e.target.value })
                      }
                    >
                      {ICON_OPTIONS.map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Color</FormLabel>
                    <Select
                      value={current.color}
                      onChange={(e) =>
                        setCurrent({ ...current, color: e.target.value })
                      }
                    >
                      {COLOR_OPTIONS.map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </Select>
                  </FormControl>
                </SimpleGrid>

                <Divider />
                <Text fontWeight="bold">Items ({current.items.length})</Text>

                <VStack spacing={2} align="stretch">
                  {current.items.map((item, i) => (
                    <Flex key={i} gap={2} align="flex-start">
                      <FormControl flex="1">
                        <FormLabel fontSize="xs">Input</FormLabel>
                        <Input
                          size="sm"
                          value={item.input}
                          onChange={(e) => setItemField(i, "input", e.target.value)}
                          placeholder="e.g. Jonnalu"
                        />
                      </FormControl>
                      <FormControl flex="1">
                        <FormLabel fontSize="xs">Output</FormLabel>
                        <Input
                          size="sm"
                          value={item.output}
                          onChange={(e) => setItemField(i, "output", e.target.value)}
                          placeholder="e.g. Jowar Atta"
                        />
                      </FormControl>
                      <FormControl flex="1">
                        <FormLabel fontSize="xs">Note (optional)</FormLabel>
                        <Input
                          size="sm"
                          value={item.note}
                          onChange={(e) => setItemField(i, "note", e.target.value)}
                          placeholder="e.g. For roti"
                        />
                      </FormControl>
                      <IconButton
                        size="sm"
                        mt={6}
                        colorScheme="red"
                        variant="ghost"
                        icon={<DeleteIcon />}
                        aria-label="Remove item"
                        onClick={() => removeItem(i)}
                      />
                    </Flex>
                  ))}
                </VStack>

                <Button
                  size="sm"
                  leftIcon={<AddIcon />}
                  variant="outline"
                  onClick={addItem}
                >
                  Add Item Row
                </Button>
              </VStack>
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