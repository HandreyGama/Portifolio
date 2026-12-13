
import {
  Badge,
  Box,
  Card,
  Flex,
  Text,
  Image,
  Button
} from "@chakra-ui/react";

export default function ProjectCards() {
  return (
    <Card.Root
      gap={0}
      bg="#17121F"
      border="1px solid"
      borderColor="#392B46"
      borderRadius="xl"
      overflow="hidden"
      transition="all 0.3s ease"
      _hover={{
        transform: "translateY(-6px)",
        borderColor: "#A855F7",
        boxShadow: "0 10px 35px rgba(168, 85, 247, 0.15)",
      }}
    >
      {/* Preview */}
      <Box
        height="180px"
        bg="#100D16"
        display="flex"
        alignItems="center"
        justifyContent="center"
        position="relative"
      >
        <Text color="purple.300" fontSize="sm">
          Project Preview
        </Text>

        <Badge
          position="absolute"
          top={3}
          left={3}
          bg="#38251F"
          color="#FF9B54"
        >
          PROJECT / 01
        </Badge>
      </Box>

      <Card.Body gap={3} padding={5}>
        <Flex justify="space-between" align="center">
          <Text
            fontSize="2xl"
            fontWeight="bold"
            color="white"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            FixJa
          </Text>
        </Flex>

        <Text color="gray.400" fontSize="sm" lineHeight="1.7">
          Uma plataforma para conectar pessoas a serviços
          e soluções de forma simples e eficiente.
        </Text>

        {/* Technologies */}
        <Flex gap={2} wrap="wrap">
          {["Python", "React", "PostgreSQL"].map((tech) => (
            <Badge
              key={tech}
              color="#D9C5F2"
              bg="#30243B"
              borderRadius="md"
              paddingX={2}
              paddingY={1}
            >
              {tech}
            </Badge>
          ))}
        </Flex>
      </Card.Body>

      <Card.Footer>
        <Button
            bg="white"
            color="black"
            width="100%"
            _hover={{
            bg: "gray.200",
            transform: "translateY(-2px)",
            }}
            transition="all 0.2s ease"
        >
            View Project
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}
