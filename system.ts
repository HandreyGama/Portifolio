
import { createSystem, defaultConfig } from "@chakra-ui/react";

const system = createSystem(defaultConfig, {
    theme: {
        tokens: {
            fonts: {
                body: {
                    value: "'Roboto', sans-serif"
                },
                heading: {
                    value: "'Plus Jakarta Sans', sans-serif"
                }
            },
            fontSizes: {
                xs: { value: "clamp(0.72rem, 0.68rem + 0.15vw, 0.8rem)" },
                sm: { value: "clamp(0.82rem, 0.78rem + 0.16vw, 0.9rem)" },
                md: { value: "clamp(0.94rem, 0.9rem + 0.2vw, 1.05rem)" },
                lg: { value: "clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem)" },
                xl: { value: "clamp(1.2rem, 1.05rem + 0.6vw, 1.5rem)" },
                "2xl": { value: "clamp(1.45rem, 1.15rem + 1.2vw, 2rem)" },
                "3xl": { value: "clamp(1.75rem, 1.3rem + 1.8vw, 2.4rem)" },
                "4xl": { value: "clamp(2rem, 1.45rem + 2.5vw, 3rem)" },
                "5xl": { value: "clamp(2.5rem, 1.8rem + 3.5vw, 4rem)" },
                "6xl": { value: "clamp(3rem, 2rem + 5vw, 5rem)" }
            }
        }
    }
});

export default system;
