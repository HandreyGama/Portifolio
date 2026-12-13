import { Grid, GridItem,Stack,Text } from "@chakra-ui/react";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiMysql, SiSqlite } from "react-icons/si";

export default function StackGridDatabase(){
    return (
        <Grid width="100%" columnGap={{base:4,md:8}} rowGap={6} templateColumns="repeat(2, minmax(0, 1fr))">
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <BiLogoPostgresql color="#4169E1" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">PostgreSQL</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <SiMysql color="#4479A1" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">MySQL</Text>
                </Stack>
                
            </GridItem>
            <GridItem>
                <Stack minHeight="112px" gap={3} align="center"
                justify="center">
                    <SiSqlite color="#003B57" size={50}/>
                    <Text color="gray.200" fontSize="sm" fontWeight="medium">SQLite</Text>
                </Stack>
              
            </GridItem>
        </Grid>
    )
}