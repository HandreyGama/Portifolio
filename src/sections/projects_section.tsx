
import ProjectsGrid from "../components/project_grid";
import { Flex, Heading } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const section = sectionRef.current;
        const heading = section?.querySelector(".projects-heading");
        if (!section || !heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            heading,
            { autoAlpha: 0, y: 18 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    once: true
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <Flex
            ref={sectionRef}
            width="100%"
            minWidth="0"
            id="projects"
            direction="column"
            alignItems="center"
            justifyContent="center"
            paddingX={{ base: "5%", md: "8%", lg: "10%" }}
            paddingY="10%"
            boxShadow="inset 0 -20px 30px -25px #000000b4"
        >
            <Flex width="100%" minWidth="0" direction="column" gap={8}>
                <Heading
                    className="projects-heading"
                    as="h2"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="var(--font-display)"
                    overflowWrap="anywhere"
                >
                    Featured Work
                </Heading>

                <ProjectsGrid />
            </Flex>
        </Flex>
    );
}
