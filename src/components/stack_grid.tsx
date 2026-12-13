
import { Grid, GridItem } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import StackCard from "./stack_card";
import StackGridFrontend from "./stack_grid_frontend";
import StackGridBackend from "./stack_grid_backend";
import StackGridDatabase from "./stack_grid_database";
import StackGridTools from "./stack_grid_tools";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StackGrid() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            ".stack-card",
            {
                opacity: 0,
                y: 60,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                    once: true
                }
            }
        );
    }, { scope: container });

    return (
        <Grid
            ref={container}
            templateColumns={{
                base: "1fr",
                md: "repeat(4, minmax(0, 1fr))"
            }}
            width="100%"
            maxWidth="1200px"
            minWidth="0"
            gap={{ base: 5, md: 7 }}
        >
            <GridItem colSpan={{ base: 1, md: 4 }}>
                <StackCard
                    title="Backend"
                    subtitle="01 / SERVER SIDE"
                    number="01"
                >
                    <StackGridBackend />
                </StackCard>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 2 }}>
                <StackCard
                    title="Frontend"
                    subtitle="02 / INTERFACE"
                    number="02"
                >
                    <StackGridFrontend />
                </StackCard>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 2 }}>
                <StackCard
                    title="Databases"
                    subtitle="03 / DATA STORAGE"
                    number="03"
                >
                    <StackGridDatabase />
                </StackCard>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 4 }}>
                <StackCard
                    title="Tools"
                    subtitle="04 / DEVELOPMENT TOOLS"
                    number="04"
                >
                    <StackGridTools />
                </StackCard>
            </GridItem>
        </Grid>
    );
}
