import Reveal from "../components/reveal";
import AboutColapsable from "../components/about_colapsable";
import { Accordion, Flex,Text, VStack } from "@chakra-ui/react";
import { LuChevronDown } from "react-icons/lu";
import SplitText from "../components/split_text";
export default function AboutSection(){
    return (
        <Flex width="100%" bg="blackAlpha.950" gap="10px" id="about" alignItems="center" direction="column" justifyContent="center" height={{base:"auto",lg:"120vh"}} paddingX="10%" paddingY="5%">
        <SplitText
            text="About Me"
            tag="h1"
            splitType="chars"
            delay={50}
            duration={0.8}
            style={{
                fontSize: "2.25rem",
                fontWeight: "bold",
                color: "white",
                fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}
        />
            <Reveal>
                <Text color="gray.600" fontStyle="italic">"Interesting in learning new ways to develop solutions"</Text>
            </Reveal>
            
            <Flex width="100%" direction={{base:"column",lg:"row"}} height={{base:"auto",lg:"80%"}}>
                <Flex width={{base:"100%",lg:"50%"}} alignItems="center" justifyContent="center" direction="column" >
                    <VStack width={{base:"100%",lg:"100%"}} padding="30px">
                        <Reveal>
                            <Text fontWeight="medium" fontFamily="'Plus Jakarta Sans', sans-serif" color="white" fontSize={{base:"xl",lg:"2xl"}}>I learn best by building real things and studying how they work underneath.</Text>
                            <Text color="gray.400">I'm a developer who likes to understand technology below the surface. I'm especially drawn to operating systems, computer architecture, networks and security,</Text>
                        </Reveal>

                    </VStack>
                </Flex>
                <Flex width={{base:"100%",lg:"50%"}} alignItems="center" justifyContent="center" direction="column" >
                    <AboutColapsable></AboutColapsable>
                </Flex>
            </Flex>
        </Flex>
    )
}