import { Grid, GridItem,Stack,Text } from "@chakra-ui/react";
import { FaGitAlt } from "react-icons/fa";
import { FcLinux } from "react-icons/fc";
import { SiDocker, SiGooglecloud, SiPostman } from "react-icons/si";

export default function StackGridTools(){
    return (
        <Grid width="100%" minWidth="0" columnGap={{base:4,md:8}} rowGap={6} templateColumns={{base:"repeat(2, minmax(0, 1fr))",md:"repeat(3, minmax(0, 1fr))"}}>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <FcLinux  size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Linux</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <FaGitAlt color="#F05032" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium" >Git</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <SiPostman color="#FF6C37" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Postman</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center" justify="center">
                    <SiDocker color="#2496ED" size={50} />
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Docker</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center" justify="center">
                    <SiGooglecloud color="#4285F4" size={50} />
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Google Cloud</Text>
                </Stack>
            </GridItem>
        </Grid>
    )
}