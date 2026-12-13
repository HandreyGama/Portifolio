import { Grid, GridItem,Stack,Text } from "@chakra-ui/react";
import { BsTypescript } from "react-icons/bs";
import { FaHtml5, FaReact } from "react-icons/fa";
import { SiChakraui } from "react-icons/si";

export default function StackGridFrontend(){
    return (
        <Grid width="100%" columnGap={{base:4,md:8}} rowGap={6} templateColumns="repeat(2, minmax(0, 1fr))">
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                    justify="center">
                    <FaReact color="#61DAFB" size={50}></FaReact>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">React</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                    justify="center">
                    <BsTypescript color="#3178C6" size={50}></BsTypescript>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">TypeScript</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                    justify="center">
                    <FaHtml5 color="#E34F26" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">HTML</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                    justify="center">
                    <SiChakraui color="#319795" size={50} />
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Chakra UI</Text>
                </Stack>
                
            </GridItem>
        </Grid>
    )
}