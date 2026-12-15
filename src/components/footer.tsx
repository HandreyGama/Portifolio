import { Box, Flex, Link, Text, VStack } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navigation = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#stack", label: "Core Stack" }
];

export default function Footer() {
    const footerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const footer = footerRef.current;
        const content = contentRef.current;
        if (!footer || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            content.children,
            { autoAlpha: 0, y: 18 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: footer,
                    start: "top 92%",
                    once: true
                }
            }
        );
    }, { scope: footerRef });

    return (
        <Box ref={footerRef} as="footer" width="100%" bg="gray.900" borderTop="1px solid" borderColor="gray.700">
            <Flex
                ref={contentRef}
                width="100%"
                maxWidth="1280px"
                marginX="auto"
                direction={{ base: "column", md: "row" }}
                justifyContent="space-between"
                gap={{ base: 8, md: 12 }}
                padding={{ base: 8, md: 12 }}
            >
                <VStack alignItems="flex-start" gap={3}>
                    <Text fontWeight="bold" color="white">Contact</Text>
                    <Link href="https://wa.me/5582998000124" target="_blank" rel="noopener noreferrer" color="gray.300">
                        WhatsApp
                    </Link>
                    <Link href="https://github.com/HandreyGama" target="_blank" rel="noopener noreferrer" color="gray.300">
                        GitHub
                    </Link>
                </VStack>

                <VStack alignItems="flex-start" gap={3}>
                    <Text fontWeight="bold" color="white">Explore</Text>
                    {navigation.map(({ href, label }) => (
                        <Link key={href} href={href} color="gray.300">
                            {label}
                        </Link>
                    ))}
                </VStack>

                <VStack alignItems={{ base: "flex-start", md: "flex-end" }} gap={3}>
                    <Text color="gray.400">Backend development with Python and APIs.</Text>
                    <Text color="gray.500" fontSize="sm">
                        © {new Date().getFullYear()} Handrey Gama
                    </Text>
                </VStack>
            </Flex>
        </Box>
    );
}