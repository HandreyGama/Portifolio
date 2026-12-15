
import { useEffect, useRef, useState } from "react";

interface Point {
    x: number;
    y: number;
}

const PARTICLES = 12;

export default function CustomCursor() {
    const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
    const animation = useRef<number | null>(null);
    const [isHovering,setIsHovering] = useState(false)

    useEffect(() => {
        const handleMouseOver = (event: MouseEvent) => {
            if (!(event.target instanceof Element)) return;
            const hovering = event.target.closest("a, button, input, textarea, select, [role='button'], [data-cursor-hover]") !== null;
            setIsHovering((current) => current === hovering ? current : hovering);
        }
        if (
            window.matchMedia("(hover: none), (pointer: coarse)").matches ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const mouse: Point = { x: 0, y: 0 };
        const trail = Array.from({ length: PARTICLES }, () => ({ x: 0, y: 0 }));

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;

            if (animation.current === null) {
                animation.current = requestAnimationFrame(animate);
            }
        };

        const animate = () => {
            let isMoving = false;

            for (let i = 0; i < PARTICLES; i++) {
                const target = i === 0 ? mouse : trail[i - 1];
                const easing = i === 0 ? 0.72 : 0.4;
                trail[i].x += (target.x - trail[i].x) * easing;
                trail[i].y += (target.y - trail[i].y) * easing;

                const element = trailRefs.current[i];
                if (element) {
                    element.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0) translate(-50%, -50%) scale(var(--cursor-hover-scale, 1))`;
                }

                if (Math.abs(target.x - trail[i].x) > 0.1 || Math.abs(target.y - trail[i].y) > 0.1) {
                    isMoving = true;
                }
            }

            animation.current = isMoving ? requestAnimationFrame(animate) : null;
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseover", handleMouseOver);

            if (animation.current !== null) {
                cancelAnimationFrame(animation.current);
            }
        };
    }, []);

    return (
        <>
            {Array.from({ length: PARTICLES }, (_, index) => (
                <div
                    key={index}
                    className={`cursor-trail ${isHovering ? "hovering":""}`}
                    ref={element => {
                        trailRefs.current[index] = element;
                    }}
                    style={{
                        opacity: 1 - index / PARTICLES,
                        width: `${10 - index * 0.65}px`,
                        height: `${10 - index * 0.65}px`
                    }}
                />
            ))}

        </>
    );
}
