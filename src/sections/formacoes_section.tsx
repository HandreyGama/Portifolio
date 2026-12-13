
import EducationTimeline from "../components/education_timeline";
import { Box, Flex, Text } from "@chakra-ui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Background from "../assets/images/background_projects.jpg";

const MotionBox = motion.create(Box);

export default function FormacoesSection() {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // Movimenta o background em uma velocidade diferente do conteúdo
    const backgroundY = useTransform(
        scrollYProgress,
        [0, 1],
        ["-15%", "15%"]
    );

    return (
        <Flex
            ref={ref}
            position="relative"
            overflow="hidden"
            width="100%"
            gap="60px"
            id="formacoes"
            alignItems="center"
            direction="column"
            justifyContent="center"
            minHeight={{ base: "100vh", lg: "200vh" }}
            paddingX="10%"
            paddingY="5%"
        >
            {/* Background com parallax */}
            <MotionBox
                position="absolute"
                inset="-20% 0"
                width="100%"
                height="140%"
                backgroundImage={`url(${Background})`}
                backgroundSize="cover"
                backgroundPosition="center"
                style={{ y: backgroundY }}
                zIndex={0}
                pointerEvents="none"
            />

            {/* Camada escura para melhorar a leitura */}
            <Box
                position="absolute"
                inset={0}
                bg="rgba(8, 7, 10, 0.65)"
                zIndex={1}
                pointerEvents="none"
            />

            {/* Conteúdo */}
            <Box position="relative" zIndex={2} width="100%">
                <Text
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    textAlign="center"
                    marginBottom="60px"
                >
                    Formações
                </Text>

                <EducationTimeline />
            </Box>
        </Flex>
    );
}
