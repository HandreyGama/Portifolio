import { Box, Flex,Link,Text, VStack } from "@chakra-ui/react";

export default function Footer(){
    return (
        <Box as="footer" width="100%" height={{base:"auto",lg:"30vh"}}>
            <Flex width="100%" height="100%" direction={{base:"column",lg:"row"}} bg="gray.900" borderTopWidth="1px" borderTopColor="gray.700">
                <Box padding="30px" gap="10px" width={{base:"100%",lg:"1/3"}} display="flex" flexDirection="column" alignItems="center" height="full">
                    <Text fontSize="20px" fontWeight="medium" color="gray.500">Contatos</Text>
                    <VStack>
                        <Link color="gray.600">Telefone</Link>
                        <Link color="gray.600">Email</Link>
                        <Link color="gray.600">Github</Link>
                    </VStack>
                </Box>
                <Box padding="30px" gap="10px" width={{base:"100%",lg:"1/3"}} display="flex" flexDirection="column" alignItems="center" height="full">
                    <Text fontSize="20px" fontWeight="medium" color="gray.500">Paginas</Text>
                    <Link color="gray.600">Home</Link>
                    <Link color="gray.600">About</Link>
                    <Link color="gray.600">Projects</Link>
                    <Link color="gray.600">Formações</Link>
                </Box>
                <Box padding="30px" gap="10px" width={{base:"100%",lg:"1/3"}} display="flex" flexDirection="column" alignItems="center" height="full">
                    <Text fontSize="20px" fontWeight="medium" color="gray.500">Redes sociais</Text>
                    <Link color="gray.600">Instagram</Link>
                    <Link color="gray.600">Twitter</Link>
                </Box>
            </Flex>
        </Box>
    )
}