
import ProjectsGrid from "../components/project_grid";
import { Flex, Heading } from "@chakra-ui/react";

export default function ProjectsSection() {
    return (
        <Flex
            width="100%"
            minWidth="0"
            id="projects"
            direction="column"
            alignItems="center"
            justifyContent="center"
            paddingX={{ base: "5%", md: "8%", lg: "10%" }}
            paddingY="10%"
            bg="radial-gradient(ellipse at 85% 12%, rgba(168, 85, 247, 0.1), transparent 35%), linear-gradient(#17121F, #08070A)"
            boxShadow="inset 0 -20px 30px -25px #000000b4"
        >
            <Flex width="100%" minWidth="0" direction="column" gap={8}>
                <Heading
                    as="h2"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="var(--font-display)"
                    overflowWrap="anywhere"
                >
                    Featured Work
                </Heading>

                <ProjectsGrid />
            </Flex>
        </Flex>
    );
}
