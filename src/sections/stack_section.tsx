import StackGrid from "../components/stack_grid";
import { Flex,Text } from "@chakra-ui/react";

export default function StackSection(){
    return (
        <Flex width="100%" bg="blackAlpha.950" gap="60px" id="stack" alignItems="center" direction="column" justifyContent="center" height={{base:"auto",lg:"180vh"}} paddingX="10%" paddingY="5%">
            <Text fontSize="4xl" fontWeight="bold" color="white" fontFamily="'Plus Jakarta Sans', sans-serif">Stack</Text>
            <StackGrid></StackGrid>
        </Flex>
    )
}