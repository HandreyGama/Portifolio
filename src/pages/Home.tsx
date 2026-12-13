import AboutSection from "../sections/about_section";
import FloatingButton from "../components/floating_button";
import Navbar from "../components/navbar";
import HomeSection from "../sections/home_section";
import { Flex } from "@chakra-ui/react";
import Footer from "../components/footer";
import ProjectsSection from "../sections/projects_section";
import FormacoesSection from "../sections/formacoes_section";
import StackSection from "../sections/stack_section";
import CustomCursor from "../components/cursor";

export default function HomePage() {
    return (
        <Flex width="100%" minWidth="0" flexDirection="column">
            <Navbar />
            <HomeSection />
            <AboutSection />
            <ProjectsSection />
            <FormacoesSection />
            <StackSection />
            <FloatingButton />
            <CustomCursor />
            <Footer />
        </Flex>
    );
}