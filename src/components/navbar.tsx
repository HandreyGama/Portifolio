import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const links = [
    { href: "#home", id: "home", label: "Home" },
    { href: "#about", id: "about", label: "About" },
    { href: "#projects", id: "projects", label: "Projects" },
    { href: "#education", id: "education", label: "Education" },
    { href: "#stack", id: "stack", label: "Stack" }
];

export default function Navbar() {
    const navRef = useRef<HTMLDivElement>(null);
    const [activeSection, setActiveSection] = useState("home");

    useGSAP(() => {
        const nav = navRef.current;
        if (!nav || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            nav.children,
            { autoAlpha: 0, y: -10 },
            { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" }
        );
    }, { scope: navRef });

    useEffect(() => {
        const sections = links
            .map(({ id }) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null);
        let observer: IntersectionObserver | null = null;
        const observeSections = () => {
            observer?.disconnect();
            observer = new IntersectionObserver((entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => {
                        const distanceFromCenter = (entry: IntersectionObserverEntry) => {
                            const section = entry.target.getBoundingClientRect();
                            return Math.abs(section.top + section.height / 2 - window.innerHeight * 0.4);
                        };
                        return distanceFromCenter(a) - distanceFromCenter(b);
                    });

                if (visibleSections[0]) {
                    setActiveSection((visibleSections[0].target as HTMLElement).id);
                }
            }, {
                rootMargin: `-${Math.round(window.innerHeight * 0.25)}px 0px -${Math.round(window.innerHeight * 0.55)}px 0px`,
                threshold: 0
            });

            sections.forEach((section) => observer?.observe(section));
        };

        observeSections();
        window.addEventListener("resize", observeSections);
        return () => {
            window.removeEventListener("resize", observeSections);
            observer?.disconnect();
        };
    }, []);

    return (
        <Flex
            ref={navRef}
            as="nav"
            aria-label="Main navigation"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            position="fixed"
            zIndex="100"
            wrap="wrap"
            paddingX={{ base: 4, md: 8 }}
            width="100%"
            minHeight={{ base: "72px", lg: "10%" }}
            paddingY={3}
            bg="rgba(8, 7, 10, 0.72)"
            backdropFilter="blur(14px)"
            borderBottom="1px solid"
            borderColor="whiteAlpha.100"
        >
            <Box display="flex" justifyContent={{ base: "center", lg: "flex-start" }} alignItems="center" width={{ base: "100%", lg: "45%" }}>
                <Text fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" fontWeight="bold" fontSize="xl" color="white">
                    Handrey Gama
                </Text>
            </Box>

            <Box
                display="flex"
                justifyContent={{ base: "space-between", lg: "flex-end" }}
                alignItems="center"
                gap={{ base: 2, md: 6 }}
                width={{ base: "100%", lg: "55%" }}
                paddingTop={{ base: 2, lg: 0 }}
                overflowX="auto"
            >
                {links.map(({ href, id, label }) => (
                    <Link
                        key={href}
                        href={href}
                        aria-current={activeSection === id ? "location" : undefined}
                        color={activeSection === id ? "purple.200" : "gray.200"}
                        fontWeight={activeSection === id ? "semibold" : "normal"}
                        fontSize="sm"
                        whiteSpace="nowrap"
                        transition="ease-in-out"
                        _hover={{ color: "purple.200", textDecorationColor:"orange.400" }}
                        _focusVisible={{ boxShadow: "var(--focus-ring)", borderRadius: "sm" }}
                    >
                        {label}
                    </Link>
                ))}
            </Box>
        </Flex>
    );
}