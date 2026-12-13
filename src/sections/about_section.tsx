import Reveal from "../components/reveal";
import AboutColapsable from "../components/about_colapsable";
import { Flex, Text, VStack } from "@chakra-ui/react";
import SplitText from "../components/split_text";

export default function AboutSection() {
    return (
        <Flex
            width="100%"
            minWidth="0"
            bg="radial-gradient(ellipse at 10% 20%, rgba(168, 85, 247, 0.1), transparent 38%), #17121F"
            gap={6}
            id="about"
            alignItems="center"
            direction="column"
            justifyContent="center"
            minHeight={{ base: "auto", lg: "100vh" }}
            paddingX={{ base: "6%", lg: "10%" }}
            paddingY={{ base: "16", lg: "12" }}
        >
            <SplitText
                text="About Me"
                tag="h2"
                splitType="words"
                delay={70}
                duration={0.7}
                className="text-gradient"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, fontFamily: "var(--font-display)" }}
            />
            <Reveal>
                <Text color="gray.300" textAlign="center" maxWidth="48rem" fontSize="md" fontStyle="italic">
                    Interested in learning new ways to develop solutions.
                </Text>
            </Reveal>
            <Flex width="100%" maxWidth="1280px" minWidth="0" direction={{ base: "column", lg: "row" }} gap={{ base: 6, lg: 10 }}>
                <Flex width={{ base: "100%", lg: "45%" }} order={{ base: 1, lg: 2 }} alignItems="center" justifyContent="center">
                    <AboutColapsable />
                </Flex>
                <Flex width={{ base: "100%", lg: "55%" }} order={{ base: 2, lg: 1 }} alignItems="center" justifyContent="center">
                    <VStack width="100%" alignItems="flex-start" gap={4} padding={{ base: 2, md: 6 }}>
                        <Reveal>
                            <Text fontWeight="semibold" color="white" fontSize="2xl" fontFamily="var(--font-display)">
                                I learn best by building real things and studying how they work underneath.
                            </Text>
                            <Text color="gray.300" lineHeight="1.8">
                                I&apos;m a developer who likes to understand technology below the surface. I&apos;m especially drawn to operating systems, computer architecture, networks, and security.
                            </Text>
                        </Reveal>
                    </VStack>
                </Flex>
            </Flex>
        </Flex>
    );
}