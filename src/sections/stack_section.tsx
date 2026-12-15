import StackGrid from "../components/stack_grid";
import { Badge, Flex, Stack, Text } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const coreStack = [
    "Python",
    "Flask",
    "FastAPI",
    "REST APIs",
    "PostgreSQL",
    "Docker",
    "Google Cloud"
];

export default function StackSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const section = sectionRef.current;
        const intro = introRef.current;
        if (!section || !intro || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            intro.children,
            { autoAlpha: 0, y: 18 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 82%",
                    once: true
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <Flex
            ref={sectionRef}
            width="100%"
            minWidth="0"
            bg="radial-gradient(ellipse at 15% 15%, rgba(168, 85, 247, 0.1), transparent 36%), linear-gradient(#17121F, #08070A)"
            gap={{ base: 8, lg: 12 }}
            id="stack"
            alignItems="center"
            direction="column"
            justifyContent="center"
            minHeight={{ base: "auto", lg: "120vh" }}
            paddingX={{ base: "6%", lg: "10%" }}
            paddingY={{ base: 16, lg: 24 }}
        >
            <Stack ref={introRef} width="100%" maxWidth="1280px" gap={4}>
                <Text
                    as="h2"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="var(--font-display)"
                    textAlign="center"
                >
                    Core Stack
                </Text>
                <Text color="gray.300" textAlign="center" maxWidth="48rem" marginX="auto">
                    Tools I use to build backend services, integrate APIs, and work with data.
                </Text>
                <Flex justifyContent="center" gap={2} wrap="wrap" aria-label="Core technologies">
                    {coreStack.map((technology) => (
                        <Badge
                            key={technology}
                            color="purple.100"
                            bg="rgba(48, 36, 59, 0.9)"
                            borderRadius="full"
                            paddingX={3}
                            paddingY={1.5}
                        >
                            {technology}
                        </Badge>
                    ))}
                </Flex>
            </Stack>
            <StackGrid />
        </Flex>
    );
}