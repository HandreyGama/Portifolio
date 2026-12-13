
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Card, Stack, Heading, Text, Badge } from "@chakra-ui/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

  useGSAP(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      element,
      { y: speed },
      {
        y: -speed,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7
        }
      }
    );
  }, { scope: ref, dependencies: [speed], revertOnUpdate: true });

  return (
    <div ref={ref}>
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
