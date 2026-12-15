
import EducationTimeline from "../components/education_timeline";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Background from "../assets/images/background_projects.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FormacoesSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const backgroundRef = useRef<HTMLImageElement>(null);

    useGSAP(() => {
        const section = sectionRef.current;
        const background = backgroundRef.current;
        if (!section || !background || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.set(background, { force3D: true, willChange: "transform,opacity" });

        const parallaxMotion = gsap.matchMedia();
        const addBackgroundParallax = (yPercent: number) => {
            gsap.to(background, {
                yPercent,
                force3D: true,
                willChange: "transform",
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.7,
                    invalidateOnRefresh: true
                }
            });
        };
        parallaxMotion.add("(max-width: 768px)", () => addBackgroundParallax(7));
        parallaxMotion.add("(min-width: 769px)", () => addBackgroundParallax(15));

        gsap.fromTo(background,
            { scale: 1.16, autoAlpha: 0, force3D: true },
            {
                scale: 1,
                autoAlpha: 1,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    once: true,
                    invalidateOnRefresh: true
                }
            }
        );

        return () => {
            parallaxMotion.revert();
        };
    }, { scope: sectionRef });

    return (
        <Flex
            ref={sectionRef}
            position="relative"
            overflow="hidden"
            width="100%"
            minWidth="0"
            gap={8}
            id="education"
            alignItems="center"
            direction="column"
            justifyContent="center"
            minHeight={{ base: "auto", lg: "130svh" }}
            paddingX={{ base: "6%", lg: "10%" }}
            paddingY={{ base: 16, lg: 24 }}
        >
            <Image
                ref={backgroundRef}
                position="absolute"
                top="-20%"
                left={0}
                width="100%"
                height="140%"
                src={Background}
                alt=""
                loading="lazy"
                decoding="async"
                objectFit="cover"
                objectPosition="center"
                aria-hidden="true"
                zIndex={0}
                pointerEvents="none"
            />

            <Box
                position="absolute"
                inset={0}
                bg="linear-gradient(180deg, rgba(8, 7, 10, 0.68), rgba(23, 18, 31, 0.78))"
                aria-hidden="true"
                zIndex={1}
                pointerEvents="none"
            />

            <Box position="relative" zIndex={2} width="100%" maxWidth="1280px">
                <Text
                    as="h2"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="var(--font-display)"
                    textAlign="center"
                    marginBottom={{ base: 10, md: 14 }}
                >
                    Education & Training
                </Text>

                <EducationTimeline />
            </Box>
        </Flex>
    );
}
