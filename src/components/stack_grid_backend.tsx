import { Grid, GridItem,Stack,Text } from "@chakra-ui/react";
import { BiLogoFlask } from "react-icons/bi";
import { FaJava, FaPython } from "react-icons/fa";
import { SiDjango, SiFastapi } from "react-icons/si";
import { TbSql } from "react-icons/tb";

export default function StackGridBackend(){
    return (
        <Grid width="100%" columnGap={{base:4,md:8}} rowGap={6} templateColumns={{base:"repeat(2, minmax(0, 1fr))",md:"repeat(3, minmax(0, 1fr))"}}>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <FaPython color="#3776AB" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Python</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                        <SiDjango color="#092E20" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Django</Text>
                </Stack>
               
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <BiLogoFlask color="#FFFFFF" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Flask</Text>
                </Stack>
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <SiFastapi color="#009688" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">FastAPI</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <FaJava color="#ED8B00" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">Java</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <TbSql color="#CC2927" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">SQL</Text>                   
                </Stack>
                
            </GridItem>
        </Grid>
    )
}