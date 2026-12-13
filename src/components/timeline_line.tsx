
import { Box } from "@chakra-ui/react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

export default function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Box
      ref={ref}
      position="absolute"
      left={{base:"10px",lg:"50%"}}
      top="0"
      bottom="0"
      width="3px"
      transform={{base:"none",lg:"translateX(-50%)"}}
      bg="whiteAlpha.200"
      borderRadius="full"
    >
      <motion.div
        style={{
          height: "100%",
          width: "100%",
          background: "#3B82F6",
          scaleY,
          transformOrigin: "top",
        }}
      />
    </Box>
  );
}
