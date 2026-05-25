import { useState, useEffect, useCallback } from "react";

const phrases = [
    "digital assets",
    "digital infrastructure",
    "AI infrastructure",
    "AI agents",
    "business operating systems",
    "Brand assets",
];

const TYPING_SPEED = 80;
const DELETING_SPEED = 50;
const PAUSE_DURATION = 3000;

const TypingAnimation = () => {
    const [displayText, setDisplayText] = useState("");
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const currentPhrase = phrases[phraseIndex];

    const tick = useCallback(() => {
        if (isPaused) return;

        if (!isDeleting) {
            // Typing
            if (displayText.length < currentPhrase.length) {
                setDisplayText(currentPhrase.slice(0, displayText.length + 1));
            } else {
                // Fully typed — pause before deleting
                setIsPaused(true);
                setTimeout(() => {
                    setIsPaused(false);
                    setIsDeleting(true);
                }, PAUSE_DURATION);
            }
        } else {
            // Deleting
            if (displayText.length > 0) {
                setDisplayText(currentPhrase.slice(0, displayText.length - 1));
            } else {
                // Fully deleted — move to next phrase
                setIsDeleting(false);
                setPhraseIndex((prev) => (prev + 1) % phrases.length);
            }
        }
    }, [displayText, isDeleting, isPaused, currentPhrase]);

    useEffect(() => {
        if (isPaused) return;
        const speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;
        const timer = setTimeout(tick, speed);
        return () => clearTimeout(timer);
    }, [tick, isDeleting, isPaused]);

    return (
        <span className="text-copper inline whitespace-normal break-words">
            <span className="whitespace-normal break-words">{displayText}</span>
            <span className="typing-cursor inline-block ml-[2px] translate-y-[0.05em]">|</span>
        </span>
    );
};

export default TypingAnimation;
