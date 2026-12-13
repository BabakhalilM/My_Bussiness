// src/components/admin/TagsInput.jsx
import React from "react";
import { HStack, Input, IconButton, Button, VStack } from "@chakra-ui/react";
import { DeleteIcon, AddIcon } from "@chakra-ui/icons";

export default function TagsInput({ value = [], onChange, placeholder }) {
  const set = (i, v) => {
    const next = [...value];
    next[i] = v;
    onChange(next);
  };
  const remove = (i) => onChange(value.filter((_, j) => j !== i));
  const add = () => onChange([...value, ""]);

  return (
    <VStack align="stretch" spacing={2}>
      {value.map((v, i) => (
        <HStack key={i}>
          <Input
            size="sm"
            value={v}
            placeholder={placeholder}
            onChange={(e) => set(i, e.target.value)}
          />
          <IconButton
            size="sm"
            icon={<DeleteIcon />}
            colorScheme="red"
            variant="ghost"
            onClick={() => remove(i)}
            aria-label="Remove"
          />
        </HStack>
      ))}
      <Button size="sm" leftIcon={<AddIcon />} onClick={add} variant="outline">
        Add item
      </Button>
    </VStack>
  );
}