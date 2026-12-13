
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
    <motion.div
      ref={ref}
      style={{ y }}
    >
      <Card.Root
        bg="gray.900"
        border="1px solid"
        borderColor="whiteAlpha.200"
        borderRadius="xl"
        p={4}
        gap={3}
      >
        <Badge colorPalette="blue" width="fit-content">
          {period}
        </Badge>

        <Stack gap={1}>
          <Heading size="lg" color="white">
            {title}
          </Heading>

          <Text color="blue.300">
            {institution}
          </Text>
        </Stack>

        <Text color="gray.400" fontSize="sm">
          {description}
        </Text>
      </Card.Root>
    </motion.div>
  );
}
