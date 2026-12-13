// src/components/admin/GalleryAdmin.jsx
import  { useState } from "react";
import {
  Box, Heading, SimpleGrid, Image, Text, Button, HStack,
  VStack, useToast, Spinner, useDisclosure,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody,
  ModalFooter, ModalCloseButton, FormControl, FormLabel, Input,
} from "@chakra-ui/react";
import { useCollection } from "../hooks/usecollection";
import ImageUpload from "./ImageUpload";
// import { useCollection } from "../../hooks/useCollection";
// import ImageUpload from "./ImageUpload";

const empty = { title: "", category: "", description: "", image: "" };

export default function GalleryAdmin() {
  const { data, loading, update, create, remove } = useCollection("galleryImages");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [current, setCurrent] = useState(null); // null = create, object = edit
  const toast = useToast();

  const openCreate = () => {
    setCurrent({ ...empty });
    onOpen();
  };

  const openEdit = (item) => {
    setCurrent({ ...item });
    onOpen();
  };

  const save = async () => {
    try {
      if (current.id) {
        await update(current.id, current);
        toast({ title: "Updated", status: "success", duration: 2000 });
      } else {
        await create(current);
        toast({ title: "Added", status: "success", duration: 2000 });
      }
      onClose();
    } catch (err) {
      toast({ title: err.message, status: "error", duration: 3000 });
    }
  };

  const del = async (id) => {
    if (!confirm("Delete this image?")) return;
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
        <Heading size="lg">Gallery Images</Heading>
        <Button colorScheme="blue" onClick={openCreate}>+ Add Image</Button>
      </HStack>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
        {data.map((img) => (
          <Box key={img.id} borderWidth={1} borderRadius="lg" overflow="hidden" bg="white">
            <Image src={img.image} alt={img.title} h="160px" w="100%" objectFit="cover" />
            <Box p={3}>
              <Text fontWeight="bold">{img.title}</Text>
              <Text fontSize="sm" color="gray.500">{img.category}</Text>
              <Text fontSize="sm" mt={1} noOfLines={2}>{img.description}</Text>
              <HStack mt={3}>
                <Button size="xs" colorScheme="blue" onClick={() => openEdit(img)}>Edit</Button>
                <Button size="xs" colorScheme="red" variant="outline" onClick={() => del(img.id)}>Delete</Button>
              </HStack>
            </Box>
          </Box>
        ))}
      </SimpleGrid>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{current?.id ? "Edit Image" : "Add Image"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {current && (
              <VStack spacing={3}>
                <FormControl isRequired>
                  <FormLabel>Title</FormLabel>
                  <Input value={current.title}
                         onChange={(e) => setCurrent({ ...current, title: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Category</FormLabel>
                  <Input value={current.category}
                         onChange={(e) => setCurrent({ ...current, category: e.target.value })} />
                </FormControl>
                <FormControl>
                  <FormLabel>Description</FormLabel>
                  <Input value={current.description}
                         onChange={(e) => setCurrent({ ...current, description: e.target.value })} />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Image</FormLabel>
                  <ImageUpload value={current.image}
                               onChange={(url) => setCurrent({ ...current, image: url })} />
                </FormControl>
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