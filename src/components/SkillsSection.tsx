import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    title: "AI & Machine Learning",
    number: "01",
    skills: ["AI Model Fine-Tuning", "LLM & Prompt Engineering", "Agentic AI Systems", "RAG Systems", "MCP Servers", "Data Science"],
  },
  {
    title: "Full Stack Development",
    number: "02",
    skills: ["React", "TypeScript", "Node.js", "Python", "MongoDB", "Docker"],
  },
  {
    title: "Specializations",
    number: "03",
    skills: ["API Integration", "Cloud Deployment", "Data Pipelines", "System Architecture", "Rapid Prototyping", "Problem Solving"],
  },
];

const certifications = [
  "IBM AI Fundamentals",
  "Google Data Analytics",
  "IBM Agile Explorer",
  "Google AI Fundamentals",
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-background" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="flex items-center gap-3 mb-16"
        >
          <span className="label-accent">What I Do</span>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        <div className="section-divider" />

        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 * gi }}
            className="border-b border-border py-12"
          >
            <div className="flex items-start gap-6 md:gap-12">
              <span className="font-display text-sm text-copper font-medium pt-1 shrink-0">
                {group.number}
              </span>
              <div className="flex-1">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Education & Certs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-20 grid md:grid-cols-2 gap-16"
        >
          <div>
            <span className="label-accent mb-6 block">Education</span>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">Eduvos</h3>
            <p className="text-muted-foreground">BSc Computer Science</p>
            <p className="text-copper text-sm mt-1">Honours in Data Science & AI — First Class</p>
          </div>
          <div>
            <span className="label-accent mb-6 block">Certifications</span>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-copper" />
                  <span className="text-sm text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
