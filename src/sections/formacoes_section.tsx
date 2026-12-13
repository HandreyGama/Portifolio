import EducationTimeline from "../components/education_timeline";
import ParallaxCard from "../components/parallax_card";
import { Flex,Grid,GridItem,Text } from "@chakra-ui/react";

export default function FormacoesSection(){
    return (
        <Flex width="100%" bg="blackAlpha.950" gap="60px" id="formacoes" alignItems="center" direction="column" justifyContent="center" height={{base:"auto",lg:"120vh"}} paddingX="10%" paddingY="5%">
            <Text fontSize="4xl" fontWeight="bold" color="white" fontFamily="'Plus Jakarta Sans', sans-serif">Formações</Text>
            <EducationTimeline></EducationTimeline>
        </Flex>
    )
}