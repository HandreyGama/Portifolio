
import { Card, Grid, GridItem } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import StackGridFrontend from "./stack_grid_frontend";
import StackGridBackend from "./stack_grid_backend";
import StackGridDatabase from "./stack_grid_database";
import StackGridTools from "./stack_grid_tools";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StackGrid() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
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
                    toggleActions: "play none none reverse"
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
            gap={5}
        >
            <GridItem colSpan={{ base: 1, md: 4 }}>
                <Card.Root className="stack-card" width="100%" padding={{base:"20px",md:"24px"}} alignItems="center" bg="gray.900">
                    <Card.Header width="100%" alignItems="center">
                        <Card.Title color="gray.200" fontSize="lg">Backend</Card.Title>
                    </Card.Header>
                    <Card.Body width="100%">
                        <StackGridBackend />
                    </Card.Body>
                </Card.Root>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 2 }}>
                <Card.Root className="stack-card" width="100%" padding={{base:"20px",md:"24px"}} alignItems="center" bg="gray.900">
                    <Card.Header width="100%" alignItems="center">
                        <Card.Title color="gray.200" fontSize="lg">Frontend</Card.Title>
                    </Card.Header>
                    <Card.Body width="100%">
                        <StackGridFrontend />
                    </Card.Body>
                </Card.Root>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 2 }}>
                <Card.Root className="stack-card" width="100%" padding={{base:"20px",md:"24px"}} alignItems="center" bg="gray.900">
                    <Card.Header width="100%" alignItems="center">
                        <Card.Title color="gray.200" fontSize="lg">Banco de Dados</Card.Title>
                    </Card.Header>
                    <Card.Body width="100%">
                        <StackGridDatabase />
                    </Card.Body>
                </Card.Root>
            </GridItem>

            <GridItem colSpan={{ base: 1, md: 4 }}>
                <Card.Root className="stack-card" width="100%" padding={{base:"20px",md:"24px"}} alignItems="center" bg="gray.900">
                    <Card.Header width="100%" alignItems="center">
                        <Card.Title color="gray.200" fontSize="lg">Ferramentas</Card.Title>
                    </Card.Header>
                    <Card.Body width="100%">
                        <StackGridTools />
                    </Card.Body>
                </Card.Root>
            </GridItem>
        </Grid>
    );
}
