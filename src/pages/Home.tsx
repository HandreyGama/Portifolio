import AboutSection from "../sections/about_section";
import FloatingButton from "../components/floating_button";
import Navbar from "../components/navbar";
import HomeSection from "../sections/home_section";
import { Box, Flex } from "@chakra-ui/react";
import Footer from "../components/footer";
import ProjectsSection from "../sections/projects_section";
import FormacoesSection from "../sections/formacoes_section";
import StackSection from "../sections/stack_section";
import CustomCursor from "../components/cursor";
import GitHubContributions from "../components/github_contributions";

export default function HomePage() {
    return (
        <Flex width="100%" minWidth="0" flexDirection="column">
            <Navbar />
            <HomeSection />
            <Box
                width="100%"
                background="radial-gradient(ellipse at 10% 20%, rgba(168, 85, 247, 0.1), transparent 38%), #17121F"
                boxShadow="inset 0 -15px 45px -15px #000000"
            >
                <GitHubContributions />
                <AboutSection />
                <ProjectsSection />
            </Box>
            
            <FormacoesSection />
            <StackSection />
            <FloatingButton />
            <CustomCursor />
            <Footer />
        </Flex>
    );
}