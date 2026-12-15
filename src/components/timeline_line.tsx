
import { Box } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TimelineLine() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = trackRef.current;
    const line = lineRef.current;
    const trigger = track?.parentElement;
    if (!track || !line || !trigger) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top 85%",
          end: "bottom 15%",
          scrub: 0.7,
          invalidateOnRefresh: true
        }
      }
    );
  }, { scope: trackRef });

  return (
    <Box
      ref={trackRef}
      position="absolute"
      left={{base:"10px",lg:"50%"}}
      top="0"
      bottom="0"
      width="3px"
      transform="translateX(-50%)"
      bg="whiteAlpha.200"
      borderRadius="full"
    >
      <Box
        ref={lineRef}
        className="education-timeline-progress"
        width="100%"
        height="100%"
        bg="#A855F7"
        borderRadius="full"
        transformOrigin="top center"
      />
    </Box>
  );
}
