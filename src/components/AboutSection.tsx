import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";

// ── Counting animation hook ──────────────────────────────────────────
function useCountUp(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return count;
}

// ── Cryptography / scramble text hook ────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

function useScrambleText(target: string, inView: boolean, duration = 1500) {
  const [text, setText] = useState(
    target
      .split("")
      .map(() => CHARS[Math.floor(Math.random() * CHARS.length)])
      .join("")
  );

  useEffect(() => {
    if (!inView) return;

    const letters = target.split("");
    const totalIterations = 20; // how many random swaps before settling
    const intervalMs = duration / (totalIterations * letters.length);
    let iteration = 0;

    const interval = setInterval(() => {
      setText(
        letters
          .map((letter, idx) => {
            // letters settle left-to-right
            if (idx < Math.floor(iteration / totalIterations * letters.length)) {
              return letter;
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration++;
      if (iteration >= totalIterations) {
        setText(target);
        clearInterval(interval);
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [inView, target, duration]);

  return text;
}

// ── Stat type ────────────────────────────────────────────────────────
interface StatItem {
  number?: number;
  suffix?: string;
  scramble?: string;
  label: string;
}

const stats: StatItem[] = [
  { number: 7, suffix: "+", label: "Years of\nExperience" },
  { number: 40, suffix: "+", label: "Projects\nDelivered" },
  { scramble: "BSc", label: "Computer\nScience" },
  { number: 1, suffix: "st", label: "Class\nHonours" },
];

// ── Individual stat card ─────────────────────────────────────────────
function StatCard({ stat, inView, index }: { stat: StatItem; inView: boolean; index: number }) {
  if (stat.scramble) {
    return <ScrambleStat stat={stat} inView={inView} index={index} />;
  }
  return <CountStat stat={stat} inView={inView} index={index} />;
}

function CountStat({ stat, inView, index }: { stat: StatItem; inView: boolean; index: number }) {
  const count = useCountUp(stat.number!, inView, 4000);

  return (
    <div
      className={`py-8 px-6 ${index < 2 ? "border-b border-border" : ""} ${index % 2 === 0 ? "border-r border-border" : ""}`}
    >
      <p className="font-display text-5xl md:text-6xl font-bold text-copper mb-3">
        <span>{count}</span>
        <span>{stat.suffix}</span>
      </p>
      <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
        {stat.label}
      </p>
    </div>
  );
}

function ScrambleStat({ stat, inView, index }: { stat: StatItem; inView: boolean; index: number }) {
  const scrambled = useScrambleText(stat.scramble!, inView, 4000);

  return (
    <div
      className={`py-8 px-6 ${index < 2 ? "border-b border-border" : ""} ${index % 2 === 0 ? "border-r border-border" : ""}`}
    >
      <p className="font-display text-5xl md:text-6xl font-bold text-copper mb-3 font-mono tracking-wider">
        {scrambled}
      </p>
      <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
        {stat.label}
      </p>
    </div>
  );
}

// ── Main section ─────────────────────────────────────────────────────
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-8">
              I believe AI
              <br />
              is a catalyst for
              <br />
              meaningful change.
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-lg">
              Skilled in designing scalable AI Agents, Fine-tuning LLMs, crafting
              high-performance prompts, building MCP servers and full stack applications.
              Strong foundation in large language models, agentic systems, data science,
              and cloud-based app development.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed max-w-lg">
              Passionate about startup environments, rapid prototyping, and bringing
              AI products from concept to production. Well researched on the latest AI
              frameworks, libraries and technologies.
            </p>
            <div className="w-12 h-px bg-copper mt-8" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-0"
          >
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} inView={isInView} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
