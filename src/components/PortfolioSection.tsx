import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, ArrowRight, Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Category = "ai" | "websites" | "ecommerce" | "systems";

interface Project {
  title: string;
  description: string;
  category: Category;
  imageSrc: string;
  videoSrc?: string;
  href: string;
}

const projects: Project[] = [
  {
    title: "Business Operating System",
    description: "An AI-powered business operating system designed for enterprise efficiency.",
    category: "ai",
    imageSrc: "/placeholder.svg",
    videoSrc: "/Business operating system .mp4",
    href: "#",
  },
  {
    title: "Agent Imperial",
    description: "Full-stack AI business assistant with real-time intelligence, CRM, and executive consulting powered by multi-domain LLMs.",
    category: "ai",
    imageSrc: "/placeholder.svg",
    videoSrc: "/agent imperial portfolio site.mp4",
    href: "https://example.com",
  },
  {
    title: "shade preview",
    description: "ai powerd beauty store",
    category: "ai",
    imageSrc: "/placeholder.svg",
    videoSrc: "/shade preview  portfolio.mp4",
    href: "https://example.com",
  },
  {
    title: "imperial axis",
    description: "Agentic powered trading platform",
    category: "ai",
    imageSrc: "/placeholder.svg",
    videoSrc: "/Screen Recording - Made with RecordCast.webm",
    href: "https://example.com",
  },
  {
    title: "INX -",
    description: "AI powered CRM system",
    category: "ai",
    imageSrc: "/placeholder.svg",
    videoSrc: "/inx.mp4",
    href: "https://example.com",
  },
  {
    title: "Bezaleel Consultants",
    description: "Business registration and corporate services website supporting market entry and compliance.",
    category: "websites",
    imageSrc: "/portfolio/bezaleel website .png",
    href: "https://www.bezaleelconsultants.co.za/",
  },
  {
    title: "CloudBooks Advisory",
    description: "Accounting and business advisory website focused on compliance, clarity, and growth support.",
    category: "websites",
    imageSrc: "/portfolio/cloudbooksadvisory.png",
    href: "https://www.cloudbooksadvisory.co.za/",
  },
  {
    title: "Professional Cleaning",
    description: "Professional cleaning services website with services, gallery, and booking flow.",
    category: "websites",
    imageSrc: "/portfolio/professionalcleaning.co.za.png",
    href: "https://www.professionalcleaning.co.za/",
  },
  {
    title: "The Learning Factor",
    description: "Tutoring and educational services website with online and in-person learning options.",
    category: "websites",
    imageSrc: "/portfolio/www.thelearningfactor.co.za.png",
    href: "https://www.thelearningfactor.co.za/",
  },
  {
    title: "Trusted Installations",
    description: "Professional DStv installations, repairs, and TV mounting services across South Africa.",
    category: "websites",
    imageSrc: "/portfolio/trustedinstallations.png",
    href: "https://www.trustedinstallations.co.za/",
  },
  {
    title: "Owethu Projects",
    description: "Property improvement company offering painting, plumbing, renovations, and maintenance services.",
    category: "websites",
    imageSrc: "/portfolio/owethu-projects.vercel.app.png",
    href: "https://owethu-projects.vercel.app/",
  },
  {
    title: "Konstruct Engineering",
    description: "Civil and structural engineering website showcasing services and project work.",
    category: "websites",
    imageSrc: "/portfolio/konstructengineering .png",
    href: "https://www.konstructengineering.co.zw/",
  },
  {
    title: "Shade Preview",
    description: "AI-powered shade and color preview tool for visualizing product finishes and paint colors in real-time.",
    category: "ecommerce",
    imageSrc: "/portfolio/shade preview.png",
    href: "https://shade-preview-ai-34.vercel.app/",
  },
  {
    title: "The Suits World",
    description: "Premium menswear e-commerce store offering tailored suits, formal wear, and accessories with a refined shopping experience.",
    category: "ecommerce",
    imageSrc: "/portfolio/TheSuitsWorld.png",
    href: "https://suitsworld.vercel.app/",
  },
  {
    title: "Teejay Bakehouse",
    description: "Artisan bakery e-commerce platform featuring custom cakes, pastries, and baked goods with online ordering.",
    category: "ecommerce",
    imageSrc: "/portfolio/teejay bakehouse.png",
    href: "https://teejaybakehouse.store/",
  },
  {
    title: "Safehands",
    description: "Vehicle sourcing and acquisition platform connecting buyers with trusted dealers for a secure car-buying experience.",
    category: "ecommerce",
    imageSrc: "/portfolio/safehands.png",
    href: "https://safe-hands-wheels-find.vercel.app/",
  },
  {
    title: "Data Pipeline System",
    description: "Scalable ETL system for multi-format dataset ingestion, normalization, anomaly detection, and automated insights.",
    category: "systems",
    imageSrc: "/placeholder.svg",
    href: "https://example.com",
  },
];

const sections: { key: Category; title: string }[] = [
  { key: "ai", title: "AI Applications" },
  { key: "websites", title: "Websites" },
  { key: "ecommerce", title: "E-Commerce Systems" },
  { key: "systems", title: "Business Operating Systems" },
];

const getDisplayHref = (href: string) => {
  try {
    const url = new URL(href);
    return `${url.hostname}${url.pathname === "/" ? "" : url.pathname}`;
  } catch {
    return href;
  }
};

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeVideo, setActiveVideo] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="section-padding bg-background" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <Dialog
          open={!!activeVideo}
          onOpenChange={(open) => {
            if (!open) setActiveVideo(null);
          }}
        >
          <DialogContent className="max-w-5xl p-0 overflow-hidden">
            {activeVideo && (
              <div className="bg-background">
                <DialogHeader className="p-6 pb-4">
                  <DialogTitle>{activeVideo.title}</DialogTitle>
                  <DialogDescription>{activeVideo.description}</DialogDescription>
                </DialogHeader>
                <div className="px-6 pb-6">
                  <video
                    key={activeVideo.videoSrc}
                    src={encodeURI(activeVideo.videoSrc ?? "")}
                    controls
                    autoPlay
                    playsInline
                    className="w-full aspect-video rounded-lg bg-black"
                  />
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-16"
        >
          <span className="label-accent mb-6 block">Selected Work</span>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6">
            Portfolio
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            A curated selection of AI applications, websites, e-commerce systems, and business operating systems I’ve designed and built.
          </p>
        </motion.div>

        <div className="section-divider mb-16" />

        {sections.map((section, si) => {
          const sectionProjects = projects.filter((p) => p.category === section.key);
          if (sectionProjects.length === 0) return null;

          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + si * 0.08 }}
              className="mb-20 last:mb-0"
            >
              <div className="mb-10">
                <h3 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                  {section.title}
                </h3>
                <div className="mt-6 section-divider" />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {sectionProjects.map((project) => (
                  <div
                    key={project.title}
                    className="group block overflow-hidden rounded-2xl border border-border bg-card/60 shadow-[0_18px_50px_rgba(0,0,0,0.45)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)] hover:bg-secondary/40 transition-all"
                  >
                    <div className="relative aspect-[16/9] bg-secondary overflow-hidden">
                      {project.videoSrc ? (
                        <video
                          src={encodeURI(project.videoSrc)}
                          muted
                          loop
                          playsInline
                          autoPlay
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={encodeURI(project.imageSrc)}
                          alt={project.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder.svg";
                          }}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />

                      {project.videoSrc && (
                        <motion.button
                          type="button"
                          onClick={() => setActiveVideo(project)}
                          className="absolute inset-0 grid place-items-center"
                          aria-label={`Play ${project.title} video`}
                          whileHover={{ scale: 1.02 }}
                        >
                          <motion.span
                            aria-hidden="true"
                            className="relative grid place-items-center h-16 w-16 rounded-full bg-background/70 border border-border shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-sm"
                            animate={{
                              scale: [1, 1.08, 1],
                              boxShadow: [
                                "0 20px 60px rgba(0,0,0,0.60)",
                                "0 26px 70px rgba(0,0,0,0.72)",
                                "0 20px 60px rgba(0,0,0,0.60)",
                              ],
                            }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <motion.span
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full border border-copper/40"
                              animate={{ scale: [1, 1.35], opacity: [0.65, 0] }}
                              transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                            />
                            <Play className="h-6 w-6 text-copper translate-x-[1px]" fill="currentColor" />
                          </motion.span>
                        </motion.button>
                      )}
                    </div>

                    <div className="p-6 md:p-8">
                      <h4 className="font-display text-2xl font-bold text-foreground mb-2">
                        {project.title}
                      </h4>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {project.description}
                      </p>

                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 flex items-center gap-2 text-muted-foreground hover:text-copper transition-colors"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">{getDisplayHref(project.href)}</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default PortfolioSection;


