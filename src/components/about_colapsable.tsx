
import {
    Accordion,
    Card,
    Text,
    Box
} from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LuChevronDown } from "react-icons/lu";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const sections = [
    {
        value: "profile",
        number: "01",
        title: "About Me",
        content: "My name is Handrey Gama. I build secure, functional, and scalable software solutions, focusing on project organization to support a more productive workflow."
    },
    {
        value: "work",
        number: "02",
        title: "What I Work With",
        content: "I develop the logic behind applications, including business rules, backend and frontend integration, database systems, automation, and API integrations."
    },
    {
        value: "methodology",
        number: "03",
        title: "Work Methodology",
        content: "I base my work on agile methodologies to make system development more efficient, supporting scalability and security across projects."
    }
];

export default function AboutColapsable() {
    const accordionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const accordion = accordionRef.current;
        if (!accordion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        accordion.querySelectorAll<HTMLElement>(".about-card").forEach((card) => {
            gsap.fromTo(
                card,
                { autoAlpha: 0, y: 22 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.65,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 88%",
                        once: true
                    }
                }
            );
        });
    }, { scope: accordionRef });

    return (
        <Accordion.Root
            ref={accordionRef}
            multiple
            collapsible
            color="white"
            gap={4}
        >
            {sections.map((section) => (
                <Accordion.Item
                    key={section.value}
                    value={section.value}
                    border="none"
                >
                    <Card.Root
                        className="about-card"
                        width="100%"
                        bg="#17121F"
                        border="1px solid"
                        borderColor="rgba(168, 85, 247, 0.25)"
                        borderRadius="xl"
                        overflow="hidden"
                        marginY={5}
                        transition="border-color 0.3s ease, box-shadow 0.3s ease"
                        _hover={{
                            borderColor: "#A855F7",
                            boxShadow: "0 0 15px rgba(168, 85, 247, 0.12)"
                        }}
                    >
                        <Accordion.ItemTrigger
                            padding={{ base: 4, md: 5 }}
                            cursor="pointer"
                            width="100%"
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            _hover={{ bg: "whiteAlpha.50" }}
                        >
                            <Box
                                display="flex"
                                alignItems="center"
                                gap={4}
                            >
                                <Text
                                    color="#A855F7"
                                    fontSize="sm"
                                    fontWeight="bold"
                                    letterSpacing="1px"
                                >
                                    {section.number}
                                </Text>

                                <Text
                                    fontWeight="bold"
                                    color="gray.100"
                                    fontSize={{ base: "md", md: "lg" }}
                                >
                                    {section.title}
                                </Text>
                            </Box>

                            <Accordion.ItemIndicator>
                                <Box
                                    transition="transform 0.3s ease"
                                    _open={{ transform: "rotate(180deg)" }}
                                >
                                    <LuChevronDown size={20} />
                                </Box>
                            </Accordion.ItemIndicator>
                        </Accordion.ItemTrigger>

                        <Accordion.ItemContent>
                            <Accordion.ItemBody
                                paddingX={{ base: 4, md: 5 }}
                                paddingBottom={5}
                                paddingLeft={{ base: 12, md: 14 }}
                            >
                                <Text
                                    color="gray.400"
                                    fontSize="sm"
                                    lineHeight="1.9"
                                    maxWidth="750px"
                                >
                                    {section.content}
                                </Text>
                            </Accordion.ItemBody>
                        </Accordion.ItemContent>
                    </Card.Root>
                </Accordion.Item>
            ))}
        </Accordion.Root>
    );
}
