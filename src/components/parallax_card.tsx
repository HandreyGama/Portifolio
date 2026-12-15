
import { Card, Stack, Heading, Text, Badge } from "@chakra-ui/react";

interface ParallaxCardProps {
  title: string;
  institution: string;
  description: string;
  period: string;
}

export default function ParallaxCard({
  title,
  institution,
  description,
  period,
}: ParallaxCardProps) {
  return (
    <div>
      <Card.Root
        bg="#17121F"
        border="1px solid"
        borderColor="#392B46"
        borderRadius="xl"
        p={4}
        gap={3}
        transition="transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease"
        _hover={{
          transform: "translateY(-4px)",
          borderColor: "#A855F7",
          boxShadow: "var(--shadow-glow)",
        }}
      >
        <Badge
          bg="#30243B"
          color="#C084FC"
          width="fit-content"
          borderRadius="md"
          px={2}
          py={1}
        >
          {period}
        </Badge>

        <Stack gap={1}>
          <Heading size="lg" color="white">
            {title}
          </Heading>

          <Text color="#FF9B54" fontWeight="medium">
            {institution}
          </Text>
        </Stack>

        <Text color="#B8ADBF" fontSize="sm" lineHeight="1.7">
          {description}
        </Text>
      </Card.Root>
    </div>
  );
}
