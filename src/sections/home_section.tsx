import { Badge, Box, Flex, Image, Link, Stack, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import avatar from "../assets/images/avatar.jpg";
import Background from "../assets/images/background.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const highlights = [
    "Python APIs",
    "Flask · FastAPI",
    "SQL databases",
    "Docker · Google Cloud"
];

const roles = [
    "Backend Developer",
    "Python Programmer",
    "CyberSec Student"
];

export default function HomeSection() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [typedRole, setTypedRole] = useState(() =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? roles[0] : ""
    );
    const [isDeletingRole, setIsDeletingRole] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const imageFrameRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const role = roles[roleIndex];
        let timer: number;

        if (!isDeletingRole && typedRole === role) {
            timer = window.setTimeout(() => setIsDeletingRole(true), 1400);
        } else if (isDeletingRole && typedRole.length === 0) {
            timer = window.setTimeout(() => {
                setIsDeletingRole(false);
                setRoleIndex((current) => (current + 1) % roles.length);
            }, 0);
        } else {
            timer = window.setTimeout(() => {
                setTypedRole(isDeletingRole
                    ? typedRole.slice(0, -1)
                    : role.slice(0, typedRole.length + 1));
            }, isDeletingRole ? 45 : 85);
        }

        return () => window.clearTimeout(timer);
    }, [isDeletingRole, roleIndex, typedRole]);

    useGSAP(() => {
        const section = sectionRef.current;
        const content = contentRef.current;
        const imageFrame = imageFrameRef.current;
        const image = imageRef.current;

        if (
            !section ||
            !content ||
            !imageFrame ||
            !image ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        gsap.fromTo(
            content.children,
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.65, delay: 0.1, stagger: 0.1, ease: "power3.out" }
        );
        gsap.fromTo(
            imageFrame,
            { autoAlpha: 0, y: 24, scale: 0.94 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, delay: 0.2, ease: "power3.out" }
        );
        const parallaxMotion = gsap.matchMedia();
        const addImageParallax = (yPercent: number) => {
            gsap.to(image, {
                yPercent,
                force3D: true,
                willChange: "transform",
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.6,
                    invalidateOnRefresh: true
                }
            });
        };
        parallaxMotion.add("(max-width: 768px)", () => addImageParallax(-6));
        parallaxMotion.add("(min-width: 769px)", () => addImageParallax(-12));

        return () => parallaxMotion.revert();
    }, { scope: sectionRef });

    return (
        <Flex
            ref={sectionRef}
            id="home"
            width="100%"
            minWidth="0"
            minHeight={{ base: "120vh", lg: "100vh" }}
            alignItems="center"
            direction={{ base: "column-reverse", lg: "row" }}
            justifyContent="center"
            paddingX={{ base: "6%", lg: "10%" }}
            paddingY={{ base: "12%", lg: "5%" }}
            bgSize="cover"
            backgroundPosition="center"
            bgRepeat="no-repeat"
            boxShadow="inset 0 -20px 30px -25px #4817dbb4"
            style={{
                backgroundImage: `linear-gradient(90deg, rgba(8, 7, 10, 0.88), rgba(52, 16, 111, 0.48)), url(${Background})`
            }}
        >
            <Flex
                width="100%"
                maxWidth="1280px"
                minWidth="0"
                alignItems="center"
                direction={{ base: "column", lg: "row" }}
                justifyContent="space-between"
                gap={{ base: 8, lg: 12 }}
            >


                <Stack
                    ref={contentRef}
                    order={{ base: 2, lg: 2 }}
                    width={{ base: "100%", lg: "58%" }}
                    minWidth="0"
                    gap={5}
                >
                    <Text color="purple.200" fontSize="sm" fontWeight="bold" letterSpacing="0.14em">
                        BACKEND ENGINEERING · PYTHON · APIS
                    </Text>

                    <Text
                        as="h1"
                        aria-label="Backend Developer, Python Programmer, CyberSec Student"
                        className="typewriter-caret"
                        fontSize={{
                            base: "clamp(2rem, 8vw, 3rem)",
                            lg: typedRole === "Computer Science Student"
                                ? "clamp(3rem, 5.5vw, 5rem)"
                                : "clamp(3rem, 5.5vw, 5rem)"
                        }}
                        fontWeight={700}
                        lineHeight={1.08}
                        minHeight="1.15em"
                        width="100%"
                        whiteSpace="nowrap"
                        fontFamily="var(--font-display)"
                    >
                        <span className="text-gradient" aria-hidden="true">{typedRole}</span>
                    </Text>

                    <Text color="gray.200" maxWidth="42rem" fontSize="lg" marginTop="-2">
                        I build dependable Python services, REST APIs, and data workflows that make complex systems easier to use.
                    </Text>

                    <Flex gap={2} wrap="wrap" aria-label="Backend development highlights">
                        {highlights.map((highlight) => (
                            <Badge
                                key={highlight}
                                color="purple.100"
                                bg="rgba(48, 36, 59, 0.9)"
                                borderRadius="full"
                                paddingX={3}
                                paddingY={1.5}
                            >
                                {highlight}
                            </Badge>
                        ))}
                    </Flex>

                    <Flex gap={3} wrap="wrap" alignItems="center" paddingTop={2}>
                        <Link
                            href="#projects"
                            display="inline-flex"
                            alignItems="center"
                            justifyContent="center"
                            minHeight="44px"
                            paddingX={5}
                            borderRadius="md"
                            bg="white"
                            color="black"
                            fontWeight="bold"
                            textDecoration="none"
                            _hover={{ bg: "gray.200", textDecoration: "none" }}
                            transition="background 0.2s ease"
                        >
                            View Projects
                        </Link>
                    </Flex>

                </Stack>
            </Flex>
            <Box
                position="relative"
                width={{ base: "min(72vw, 300px)", lg: "min(38vw, 440px)" }}
                aspectRatio="1">
                {/* Glow */}
                <Box
                    position="absolute"
                    inset="-12px"
                    borderRadius="inherit"
                    background="linear-gradient(135deg, #A855F7, #FB7039)"
                    filter="blur(35px)"
                    opacity={0.35}
                    zIndex={0}
                />


                <Box
                    ref={imageFrameRef}
                    position="relative"
                    zIndex={1}
                    width="100%"
                    height="100%"
                    padding="3px"
                    borderRadius="48% 52% 55% 45% / 48% 44% 56% 52%"
                    background="linear-gradient(145deg, #A855F7, #FB7039)"
                    transformStyle="preserve-3d"
                    >
                        <Image
                            ref={imageRef}
                            src={avatar}
                            alt="Portrait of Handrey Gama"
                            width="100%"
                            height="100%"
                            objectFit="cover"
                            borderRadius="inherit"
                        />
                    </Box>
            </Box>
        </Flex>
    );
}
