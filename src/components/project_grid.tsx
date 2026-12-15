
import {
    Box,
    Grid,
    GridItem,
    Heading,
    IconButton,
    Flex,
    Stack,
    Text
} from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import ProjectCards from "./projects_cards";
import GetRepos, { type GitHubRepository } from "../services/api";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fallbackProjectContent, projectContent } from "../data/project_content";

const PROJECTS_PER_PAGE = 3;

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectsGrid() {
    const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
    const [startIndex, setStartIndex] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const [loadError, setLoadError] = useState(false);
    const carouselRef = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function fetchRepos() {
            try {
                setRepositories(await GetRepos());
            } catch (error) {
                console.error(error);
                setLoadError(true);
            }
        }

        fetchRepos();
    }, []);

    useGSAP(() => {
        const carousel = carouselRef.current;
        if (!carousel || !repositories.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        gsap.fromTo(
            ".project-card",
            { opacity: 0, y: direction * 18, scale: 0.985 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: carousel,
                    start: "top 88%",
                    once: true
                }
            }
        );
    }, {
        scope: carouselRef,
        dependencies: [direction, repositories.length, startIndex],
        revertOnUpdate: true
    });

    useGSAP(() => {
        const intro = introRef.current;
        if (!intro || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            intro.children,
            { autoAlpha: 0, y: 18 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: intro,
                    start: "top 88%",
                    once: true
                }
            }
        );
    }, { scope: introRef });

    const navigate = (step: 1 | -1) => {
        if (repositories.length <= PROJECTS_PER_PAGE) return;

        setDirection(step);
        setStartIndex((current) =>
            (current + step * PROJECTS_PER_PAGE + repositories.length) % repositories.length
        );
    };

    const visibleRepositories = Array.from(
        { length: Math.min(PROJECTS_PER_PAGE, repositories.length) },
        (_, index) => repositories[(startIndex + index) % repositories.length]
    );

    return (
        <Stack gap={8} width="100%" minWidth="0">
            <Flex alignItems="flex-end" justifyContent="space-between" gap={4} flexWrap="wrap" minWidth="0">
                <Stack ref={introRef} gap={2} minWidth="0">
                    <Text color="purple.300" fontSize="sm" fontWeight="bold" letterSpacing="0.14em">
                        SELECTED WORK
                    </Text>
                    <Heading color="white" size="2xl" overflowWrap="anywhere">
                        Projects built to solve problems
                    </Heading>
                </Stack>
                <Flex gap={2}>
                    <IconButton
                        aria-label="Previous projects"
                        onClick={() => navigate(-1)}
                        disabled={repositories.length <= PROJECTS_PER_PAGE}
                        variant="outline"
                        color="white"
                        borderColor="#392B46"
                        _hover={{ bg: "#30243B" }}
                    >
                        <LuChevronLeft />
                    </IconButton>
                    <IconButton
                        aria-label="Next projects"
                        onClick={() => navigate(1)}
                        disabled={repositories.length <= PROJECTS_PER_PAGE}
                        variant="outline"
                        color="white"
                        borderColor="#392B46"
                        _hover={{ bg: "#30243B" }}
                    >
                        <LuChevronRight />
                    </IconButton>
                </Flex>
            </Flex>

            {loadError && (
                <Text role="alert" aria-live="polite" color="gray.300">
                    Projects could not be loaded right now. Please try again later.
                </Text>
            )}

            <Box ref={carouselRef} width="100%" minWidth="0">
                <Grid
                    templateColumns={{
                        base: "minmax(0, 1fr)",
                        md: "repeat(2, minmax(0, 1fr))"
                    }}
                    gridAutoRows={{ base: "auto", md: "minmax(220px, auto)" }}
                    alignItems="stretch"
                    gap={5}
                    width="100%"
                    minWidth="0"
                >
                    {visibleRepositories.map((repo, index) => {
                        const content = projectContent[repo.name] ?? fallbackProjectContent;
                        const tags = [...new Set([
                            repo.language,
                            ...(repo.topics ?? []),
                            ...content.technologies
                        ].filter((tag): tag is string => Boolean(tag)))];

                        return (
                            <GridItem
                                key={repo.id}
                                minWidth="0"
                                display="flex"
                                gridColumn={{
                                    base: "auto",
                                    md: index === 0 ? "1 / -1" : "auto"
                                }}
                            >
                                <ProjectCards
                                    title={content.title ?? repo.name}
                                    problem={content.problem}
                                    solution={content.solution}
                                    result={content.result}
                                    tags={tags}
                                    link={repo.html_url}
                                    featured={index === 0}
                                />
                            </GridItem>
                        );
                    })}
                </Grid>
            </Box>
        </Stack>
    );
}
