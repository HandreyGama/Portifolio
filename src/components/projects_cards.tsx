
import {
    Badge,
    Box,
    Card,
    Flex,
    Link,
    Stack,
    Text,
} from "@chakra-ui/react";

interface ProjectCardProps {
    title: string;
    link: string;
    problem: string;
    solution: string;
    result: string;
    tags?: string[];
    featured?: boolean;
}

export default function ProjectCards({
    title,
    link,
    problem,
    solution,
    result,
    tags = [],
    featured = false
}: ProjectCardProps) {

    return (
            <Card.Root
                className="project-card"
                height="100%"
                width="100%"
                minWidth="0"
                display="flex"
                flexDirection="column"
                gap={0}
                bg="#17121F"
                border="1px solid"
                borderColor="#392B46"
                borderRadius="xl"
                overflow="hidden"
                transition="transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease"
                _hover={{
                    transform: "translateY(-5px)",
                    boxShadow: "var(--shadow-glow)",
                    borderColor: "#A855F7"
                }}
            >
            {/* Content */}
            <Card.Body
                gap={4}
                padding={5}
                flex="1"
                display="flex"
                flexDirection="column"
                minWidth="0"
            >
                <Badge
                    width="fit-content"
                    bg="#38251F"
                    color="#FF9B54"
                >
                    PROJECT
                </Badge>

                <Text fontSize="2xl" fontWeight="bold" color="white" fontFamily="'Plus Jakarta Sans', sans-serif" overflowWrap="anywhere">
                    {title}
                </Text>

                <Stack gap={3} direction={featured ? { base: "column", md: "row" } : "column"}>
                    <Box flex={featured ? "1" : undefined}>
                        <Text color="purple.300" fontSize="xs" fontWeight="bold" letterSpacing="0.12em">
                            PROBLEM
                        </Text>
                        <Text color="gray.300" fontSize="sm" lineHeight="1.6" overflowWrap="anywhere">
                            {problem}
                        </Text>
                    </Box>
                    <Box flex={featured ? "1" : undefined}>
                        <Text color="purple.300" fontSize="xs" fontWeight="bold" letterSpacing="0.12em">
                            SOLUTION
                        </Text>
                        <Text color="gray.300" fontSize="sm" lineHeight="1.6" overflowWrap="anywhere">
                            {solution}
                        </Text>
                    </Box>
                    <Box flex={featured ? "1" : undefined}>
                        <Text color="purple.300" fontSize="xs" fontWeight="bold" letterSpacing="0.12em">
                            RESULT
                        </Text>
                        <Text color="gray.300" fontSize="sm" lineHeight="1.6" overflowWrap="anywhere">
                            {result}
                        </Text>
                    </Box>
                </Stack>

                {/* Technologies */}
                <Flex gap={2} wrap="wrap" marginTop="auto" minWidth="0" aria-label="Technologies used">
                    {tags.map((tech) => (
                        <Badge
                            key={tech}
                            color="#D9C5F2"
                            bg="#30243B"
                            borderRadius="md"
                            paddingX={2}
                            paddingY={1}
                            maxWidth="100%"
                            whiteSpace="normal"
                            overflowWrap="anywhere"
                        >
                            {tech}
                        </Badge>
                    ))}
                </Flex>
            </Card.Body>

            {/* Footer */}
            <Card.Footer padding={5} paddingTop={0} minWidth="0">
                <Link
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title} on GitHub (opens in a new tab)`}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    bg="white"
                    color="black"
                    width="100%"
                    paddingX={4}
                    paddingY={2}
                    borderRadius="md"
                    fontWeight="semibold"
                    textDecoration="none"
                    _hover={{
                        bg: "gray.200",
                        transform: "translateY(-2px)",
                        textDecoration: "none"
                    }}
                    transition="all 0.2s ease"
                >
                    View on GitHub
                </Link>
            </Card.Footer>
        </Card.Root>
    );
}
