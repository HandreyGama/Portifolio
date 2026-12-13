
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollRevealProps {
    children: React.ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
}

export default function ScrollReveal({
    children,
    delay = 0,
    direction = "up"
}: ScrollRevealProps) {

    const container = useRef<HTMLDivElement>(null);

    const directions = {
        up: { y: 50, x: 0 },
        down: { y: -50, x: 0 },
        left: { x: 50, y: 0 },
        right: { x: -50, y: 0 }
    };

    useGSAP(() => {
        gsap.fromTo(
            container.current,
            {
                opacity: 0,
                ...directions[direction]
            },
            {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, { scope: container, dependencies: [delay, direction] });

    return (
        <div ref={container}>
            {children}
        </div>
    );
}
