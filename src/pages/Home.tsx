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
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
    useEffect(() => {
        let frame = 0;
        let active = true;

        const refresh = () => {
            if (!active || frame !== 0) return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                ScrollTrigger.refresh();
            });
        };

        const images = Array.from(document.images);
        images.forEach((image) => {
            if (!image.complete) image.addEventListener("load", refresh);
        });
        window.addEventListener("load", refresh);
        window.addEventListener("resize", refresh);
        refresh();
        void document.fonts.ready.then(refresh);

        return () => {
            active = false;
            images.forEach((image) => image.removeEventListener("load", refresh));
            window.removeEventListener("load", refresh);
            window.removeEventListener("resize", refresh);
            if (frame !== 0) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <Flex width="100%" minWidth="0" flexDirection="column">
            <Navbar />
            <HomeSection />
            <Box
                width="100%"
                background="radial-gradient(ellipse at 10% 20%, #a855f71a, transparent 38%), #17121F"
                boxShadow="inset 0 -15px 45px -15px #000000"
            >
                <GitHubContributions />
                <AboutSection />
                <ProjectsSection />
            </Box>
            
            <FormacoesSection />
            <Box width="100%" boxShadow="inset 30px -15px 45px 15px #560977">
                <StackSection />
            </Box>

            <FloatingButton />
            <CustomCursor />
            <Footer />
        </Flex>
    );
}