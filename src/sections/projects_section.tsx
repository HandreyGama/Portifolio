import ProjectsGrid from "../components/project_grid";
import { Box, Flex,Text } from "@chakra-ui/react";

export default function ProjectsSection(){
    return (
        <Flex width="100%" boxShadow="inset 0 -20px 30px -25px #000000b4"id="projects" direction="column" alignItems="center" wrap="wrap-reverse" justifyContent="center" height={{base:"auto",lg:"250vh"}} paddingX="10%" paddingY="5%" bg="linear-gradient(#17121F,#000000)">
            <Flex width="100%" direction="column">
                <Text
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="'Plus Jakarta Sans', sans-serif">
                    Featured Projects
                </Text>
                <ProjectsGrid></ProjectsGrid>
            </Flex>
        </Flex>
    )
}