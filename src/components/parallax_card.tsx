
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Card, Stack, Heading, Text, Badge } from "@chakra-ui/react";

interface ParallaxCardProps {
  title: string;
  institution: string;
  description: string;
  period: string;
  speed?: number;
}

export default function ParallaxCard({
  title,
  institution,
  description,
  period,
  speed = 40,
}: ParallaxCardProps) {

  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [speed, -speed]
  );

  return (
    <motion.div ref={ref} style={{ y }}>
      <Card.Root
        bg="#17121F"
        border="1px solid"
        borderColor="#392B46"
        borderRadius="xl"
        p={4}
        gap={3}
        transition="all 0.3s ease"
        _hover={{
          borderColor: "#A855F7",
          boxShadow: "0 8px 30px rgba(168, 85, 247, 0.12)",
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
    </motion.div>
  );
}
