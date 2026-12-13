import { Box, Flex,Link,Text } from "@chakra-ui/react";

export default function Navbar(){
    return (
        <Flex position="fixed" zIndex="100" wrap="wrap" paddingX="30px" width="100%" paddingY="10px" height={{base:"auto",lg:"10%"}}>
            <Box display="flex" justifyContent={{base:"center",lg:"left"}} alignItems="center" width={{base:"100%",lg:"70%"}}>
                <Box display="flex" justifyContent="left" alignItems="center">
                    <Text fontFamily="Plus Jakarta Sans, sans-serif"  fontWeight="bold" fontSize="2xl" color="white">HandreyGama</Text>
                </Box>
            </Box>
                
            <Box display="flex" justifyContent="space-between" alignItems="center" width={{base:"100%",lg:"30%"}}>
                <Link  href="#home" color="white">Home</Link>
                <Link  href="#about" color="white">About</Link>
                <Link href="#projects" color="white">Projects</Link>
                <Link href="#formacoes" color="white">Formações</Link>
                <Link href="#stack" color="white">Stack</Link>
            </Box>
            <Box></Box>
        </Flex>
    )
}