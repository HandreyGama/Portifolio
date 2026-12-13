
import { useEffect, useRef, useState } from "react";

interface Point {
    x: number;
    y: number;
}

const PARTICLES = 12;

export default function CustomCursor() {
    const [position, setPosition] = useState<Point>({ x: 0, y: 0 });
    const [trail, setTrail] = useState<Point[]>(
        Array.from({ length: PARTICLES }, () => ({ x: 0, y: 0 }))
    );

    const mouse = useRef<Point>({ x: 0, y: 0 });
    const animation = useRef<number | null>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            setPosition(mouse.current);
        };

        const animate = () => {
            setTrail(prev => {
                const next = [...prev];

                next[0] = {
                    x: next[0].x + (mouse.current.x - next[0].x) * 0.35,
                    y: next[0].y + (mouse.current.y - next[0].y) * 0.35
                };

                for (let i = 1; i < PARTICLES; i++) {
                    next[i] = {
                        x: next[i].x + (next[i - 1].x - next[i].x) * 0.35,
                        y: next[i].y + (next[i - 1].y - next[i].y) * 0.35
                    };
                }

                return next;
            });

            animation.current = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove);
        animation.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);

            if (animation.current !== null) {
                cancelAnimationFrame(animation.current);
            }
        };
    }, []);

    return (
        <>
            {trail.map((point, index) => (
                <div
                    key={index}
                    className="cursor-trail"
                    style={{
                        left: point.x,
                        top: point.y,
                        opacity: 1 - index / PARTICLES,
                        width: `${10 - index * 0.65}px`,
                        height: `${10 - index * 0.65}px`
                    }}
                />
            ))}

            <div
                className="custom-cursor"
                style={{
                    left: position.x,
                    top: position.y
                }}
            />
        </>
    );
}
