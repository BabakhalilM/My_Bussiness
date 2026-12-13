// src/components/admin/ImageUpload.jsx
import  { useState } from "react";
import PropTypes from "prop-types";
import { Box, Button, Input, HStack, Image, Text } from "@chakra-ui/react";
import { uploadImage } from "../hooks/usecollection";
// import { uploadImage } from "../../hooks/useCollection";

export default function ImageUpload({ value, onChange }) {
  const [busy, setBusy] = useState(false);

  const pick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (err) {
      alert("Upload failed: " + err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box>
      <HStack mb={2}>
        {value && (
          <Image src={value} alt="preview" boxSize="60px" objectFit="cover" borderRadius="md" />
        )}
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Image URL or upload" />
      </HStack>
      <HStack>
        <Button as="label" size="sm" isLoading={busy} colorScheme="purple" variant="outline">
          Upload File
          <input type="file" hidden accept="image/*" onChange={pick} />
        </Button>
        <Text fontSize="xs" color="gray.500">…or paste a URL above</Text>
      </HStack>
    </Box>
  );
}

ImageUpload.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};