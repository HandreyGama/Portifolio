import { IconButton } from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function FloatingButton() {
    const buttonRef = useRef<HTMLButtonElement>(null);

    useGSAP((_, contextSafe) => {
        const button = buttonRef.current;
        if (!button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            button,
            { autoAlpha: 0, y: 18, scale: 0.9 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, delay: 0.5, ease: "power3.out" }
        );
        if (!contextSafe) return;

        const animateHover = contextSafe(() => {
            gsap.to(button, { y: -4, scale: 1.06, duration: 0.2, ease: "power3.out", overwrite: "auto" });
        });
        const resetHover = contextSafe(() => {
            gsap.to(button, { y: 0, scale: 1, duration: 0.25, ease: "power3.out", overwrite: "auto" });
        });
        const animateClick = contextSafe(() => {
            gsap.fromTo(button, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(1.7)", overwrite: "auto" });
        });

        button.addEventListener("pointerenter", animateHover);
        button.addEventListener("pointerleave", resetHover);
        button.addEventListener("click", animateClick);
        return () => {
            button.removeEventListener("pointerenter", animateHover);
            button.removeEventListener("pointerleave", resetHover);
            button.removeEventListener("click", animateClick);
        };
    }, { scope: buttonRef });

    return (
        <IconButton
            ref={buttonRef}
            aria-label="Contact Handrey on WhatsApp"
            onClick={() => window.open("https://wa.me/5582998000124", "_blank", "noopener,noreferrer")}
            position="fixed"
            zIndex="110"
            rounded="full"
            borderWidth="1px"
            borderColor="transparent"
            borderStyle="solid"
            minWidth="56px"
            minHeight="56px"
            bottom={{ base: "16px", md: "24px" }}
            right={{ base: "16px", md: "24px" }}
            bg="linear-gradient(#1b1525, #1b1525) padding-box, linear-gradient(135deg, #c084fc, #fb7039) border-box"
            backdropFilter="blur(12px)"
            boxShadow="var(--shadow-md)"
            transition="background 0.2s ease"
            _hover={{ boxShadow: "var(--shadow-glow)" }}
            _focusVisible={{ boxShadow: "var(--focus-ring)" }}
        >
            <FaWhatsapp size="26px" color="green" aria-hidden="true" />
        </IconButton>
    );
}