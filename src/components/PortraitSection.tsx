import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PortraitSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="bg-background relative overflow-hidden" ref={ref}>
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full max-w-sm md:max-w-md lg:max-w-lg aspect-auto overflow-hidden"
                >
                    <img
                        src={encodeURI("/mcmarsh  edited.png")}
                        alt="Mcmarsh Dzwimbu"
                        className="w-full h-auto object-cover object-top"
                    />
                    {/* Subtle bottom gradient to blend nice with background */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
                </motion.div>

                {/* Soft elegant glow behind the portrait */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-lg h-[80%] bg-copper/10 blur-[100px] rounded-full pointer-events-none" />

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-foreground/80 md:text-muted-foreground text-sm sm:text-base md:text-lg max-w-md leading-relaxed text-center mt-10 md:mt-12 bg-background/55 backdrop-blur-sm rounded-lg p-3 md:p-0 md:bg-transparent md:backdrop-blur-0 relative z-20"
                >
                    A results-driven engineer focused on creating
                    intelligent AI systems and immersive digital
                    experiences that push boundaries.
                </motion.p>
            </div>
        </section>
    );
};

export default PortraitSection;
