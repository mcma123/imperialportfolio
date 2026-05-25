import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";

const HeroSection = () => {
  return (
    <section className="relative min-h-[40svh] md:min-h-screen flex items-center md:items-end bg-background overflow-hidden pt-24 md:pt-20">
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          src={encodeURI("/mcmarsh portfolio_WRSAI_result.mp4")}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full bg-black object-cover"
        />
        <div className="absolute inset-0 bg-background/80 md:bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>



      {/* Floating particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-copper/20 rounded-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-12 pb-8 md:pb-20 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-copper" />
          <span className="label-accent">Full Stack AI Engineer</span>
        </motion.div>

        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.92] tracking-tight mb-7 md:mb-8"
          >
            <span className="text-foreground">WE BUILD</span>
            <br />
            <TypingAnimation />
          </motion.h1>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
