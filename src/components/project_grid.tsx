import { Grid, GridItem, Heading, Stack,Text } from "@chakra-ui/react";
import ProjectCards from "./projects_cards";
import ScrollReveal from "./scroll_reveal";

export default function ProjectsGrid(){
    return (
        <Stack gap={8} width="100%">
            <Stack gap={2}>
                <Text color="white">PROJECTS</Text>
                <Heading color="white" size="2xl">Selected Projects</Heading>
            </Stack>
            <Grid 
            templateColumns={{
                base:"1fr",
                md: "repeat(2, 1fr)",                
            }}
            width="100%"
            minWidth="0"    
            gap={5}>
                <GridItem colSpan={{base:1,md:2}}>
                    <ScrollReveal>
                        <ProjectCards></ProjectCards>
                    </ScrollReveal>
                </GridItem>    
                <GridItem>
                    <ScrollReveal>
                        <ProjectCards></ProjectCards>
                    </ScrollReveal>
                </GridItem>
                <GridItem>
                    <ScrollReveal>
                        <ProjectCards></ProjectCards>
                    </ScrollReveal>
                </GridItem>
                
            </Grid>
        </Stack>
    )
}