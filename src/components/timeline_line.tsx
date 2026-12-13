
import { Box } from "@chakra-ui/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function TimelineLine() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const line = lineRef.current;
    const track = trackRef.current;
    const trigger = track?.parentElement;
    if (!line || !track || !trigger) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    gsap.set(line, { scaleY: 0, transformOrigin: "top center" });
    const setProgress = gsap.quickSetter(line, "scaleY");
    let frame = 0;
    let active = true;
    const updateProgress = () => {
      frame = 0;
      if (!active) return;

      const bounds = trigger.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = gsap.utils.clamp(
        0,
        1,
        (viewportHeight * 0.85 - bounds.top) / (bounds.height + viewportHeight * 0.5)
      );
      setProgress(progress);
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();
    void document.fonts.ready.then(scheduleUpdate);

    return () => {
      active = false;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, { scope: trackRef });

  return (
    <Box
      ref={trackRef}
      position="absolute"
      left={{base:"10px",lg:"50%"}}
      top="0"
      bottom="0"
      width="3px"
      transform={{base:"none",lg:"translateX(-50%)"}}
      bg="whiteAlpha.200"
      borderRadius="full"
    >
      <Box
        ref={lineRef}
        width="100%"
        height="100%"
        bg="#A855F7"
        borderRadius="full"
        transformOrigin="top center"
      />
    </Box>
  );
}
