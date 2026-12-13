
import { Card, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface StackCardProps {
    title: string;
    subtitle: string;
    number: string;
    children: ReactNode;
}

export default function StackCard({
    title,
    subtitle,
    number,
    children
}: StackCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    useGSAP((_, contextSafe) => {
        const card = cardRef.current;
        if (
            !card ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            window.matchMedia("(hover: none)").matches
        ) {
            return;
        }
        if (!contextSafe) return;

        const handlePointerEnter = contextSafe(() => {
            gsap.to(card, { y: -6, duration: 0.25, ease: "power3.out", overwrite: "auto" });
        });
        const handlePointerLeave = contextSafe(() => {
            gsap.to(card, { y: 0, duration: 0.3, ease: "power3.out", overwrite: "auto" });
        });

        card.addEventListener("pointerenter", handlePointerEnter);
        card.addEventListener("pointerleave", handlePointerLeave);
        return () => {
            card.removeEventListener("pointerenter", handlePointerEnter);
            card.removeEventListener("pointerleave", handlePointerLeave);
            gsap.killTweensOf(card);
        };
    }, { scope: cardRef });

    return (
        <Card.Root
            ref={cardRef}
            className="stack-card"
            width="100%"
            position="relative"
            overflow="hidden"
            border="1px solid"
            borderColor="rgba(168, 85, 247, 0.25)"
            borderRadius="2xl"
            background="linear-gradient(145deg, #1B1525 0%, #12101A 100%)"
            padding={{ base: "20px", md: "28px" }}
            transition="border-color 0.25s ease, box-shadow 0.25s ease"
            _hover={{
                borderColor: "#A855F7",
                boxShadow: "var(--shadow-glow)"
            }}
            _before={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #A855F7, transparent)"
            }}
        >
            <Card.Header
                width="100%"
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                paddingBottom={5}
            >
                <div>
                    <Text
                        color="#A855F7"
                        fontSize="xs"
                        fontWeight="bold"
                        letterSpacing="2px"
                        marginBottom={1}
                    >
                        {subtitle}
                    </Text>

                    <Card.Title
                        color="gray.100"
                        fontSize="2xl"
                        fontWeight="bold"
                    >
                        {title}
                    </Card.Title>
                </div>

                <Text
                    fontSize="2xl"
                    fontWeight="bold"
                    color="rgba(168, 85, 247, 0.35)"
                >
                    {number}
                </Text>
            </Card.Header>

            <Card.Body width="100%" paddingTop={2}>
                {children}
            </Card.Body>
        </Card.Root>
    );
}
