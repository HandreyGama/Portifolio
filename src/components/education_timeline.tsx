
import { Box, Grid, GridItem } from "@chakra-ui/react";
import ParallaxCard from "./parallax_card";
import TimelineLine from "./timeline_line";

const formations = [
  {
    title: "Computer Science",
    institution: "UNIMA",
    period: "2025 — PRESENT",
    description: "Academic degree in computer science.",
    side: "left",
  },
  {
    title: "Cybersecurity",
    institution: "Hackers do Bem",
    period: "2025",
    description: "Cybersecurity training program.",
    side: "right",
  },
  {
    title: "Programming",
    institution: "Alura",
    period: "2025 — PRESENT",
    description: "Programming and software development courses.",
    side: "left",
  },
];

export default function EducationTimeline() {
  return (
    <Box position="relative" width="100%">
      <TimelineLine />

      <Box position="relative" zIndex={1}>
        {formations.map((item) => (
          <Grid
            key={item.title}
            templateColumns={{base:"20px 1fr",lg:"1fr 40px 1fr"}}
            gap={4}
            mb={16}
            alignItems="center"
          >
            <GridItem gridColumn={{base:"2",lg:item.side === "left" ? "1" : "3"}} gridRow="1">
              {item.side === "left" && (
                <ParallaxCard
                  {...item}
                  speed={35}
                />
              )}
            </GridItem>

            <GridItem gridColumn={{base:"1",lg:"2"}} gridRow="1" display="flex" justifyContent="center">
              <Box
                width="14px"
                height="14px"
                borderRadius="full"
                bg="blue.400"
                border="3px solid"
                borderColor="blue.200"
                boxShadow="0 0 15px rgba(59,130,246,0.6)"
              />
            </GridItem>

            {item.side === "right" && (
              <GridItem gridColumn={{base:"2",lg:"3"}} gridRow="1">
                <ParallaxCard
                  {...item}
                  speed={55}
                />
              </GridItem>
            )}
          </Grid>
        ))}
      </Box>
    </Box>
  );
}
