import { Badge, Box, Button, Flex,Stack,Text,Image } from "@chakra-ui/react";
import avatar from "../assets/images/avatar.jpg"
import { TypeAnimation } from "react-type-animation";

export default function HomeSection(){
    return (
        <Flex id="home" width="100%" alignItems="center" direction={{base:"column",lg:"row"}} wrap={{base:"nowrap",lg:"wrap-reverse"}} justifyContent="center" height={{base:"auto",lg:"100vh"}} minHeight={{base:"120vh",lg:"100vh"}} paddingX="10%" paddingY="5%" bg="blackAlpha.950">
            <Flex width="90%" alignItems="center" direction={{base:"column",lg:"row"}} wrap={{base:"nowrap",lg:"wrap-reverse"}} justifyContent="center" height={{base:"auto",lg:"100%"}}>
                <Box order={{base:2,lg:0}} display="flex" flexDirection="column" justifyContent="center" height={{base:"auto",lg:"100%"}} width={{base:"100%",lg:"50%"}}
                padding="5%" gap="20px"> 
                    <Stack gap="10px">
                        <Text lineHeight="1" fontSize={{base:"20px",lg:"2xl",xl:"6xl"}}
                        color="white"
                        fontFamily="'Plus Jakarta Sans', sans-serif"
                        fontWeight="bold"
                        >
                        <TypeAnimation
                        sequence={[
                            "Desenvolvedor Backend",
                            5000,
                            "Programador Python",
                            5000,
                            "Estudante de Computação",
                            5000,
                            "Desenvolvedor Web",
                            5000
                        ]} 
                        speed={50}
                        deletionSpeed={50}
                        repeat={Infinity}
                        cursor={true}>
                        </TypeAnimation>   
                        </Text>
                        <Text color="gray.400">
                            Dev a +1 Ano | Construindo soluções de software | Desenvolvedor Web 
                        </Text> 
                    </Stack>
                    <Box>
                        <Button bg="white" color="black"> Ver mais</Button>
                    </Box>
                </Box>
                <Box order={{base:1,lg:0}} display="flex" alignItems="center" justifyContent="center" height={{base:"auto",lg:"100%"}} width={{base:"100%",lg:"50%"}}
                padding="5%"> 
                    <Image rounded="100%" borderWidth="1px" width="auto"  height={{base:"80%",lg:"80%"}} borderColor="gray.400" src={avatar}></Image>
                </Box>
            </Flex>

        </Flex>
    )

}