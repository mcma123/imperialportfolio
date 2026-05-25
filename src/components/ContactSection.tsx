import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "office@innovationimperial.net",
    href: "mailto:office@innovationimperial.net",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "069 790 6374",
    href: "tel:0697906374",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Innovation Imperial",
    href: "https://www.linkedin.com/company/innovation-imperial/?viewAsMember=true",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-background" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <div className="copper-line mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="label-accent mb-6 block">Get in Touch</span>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6">
            Let's <span className="text-copper">Talk</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-md mx-auto">
            I'm open to new opportunities, freelance work, and
            exciting AI projects. Let's build something extraordinary.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-px bg-border max-w-3xl mx-auto"
        >
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.label === "LinkedIn" ? "_blank" : undefined}
              rel={contact.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              className="bg-background p-8 text-center group hover:bg-secondary/50 transition-colors"
            >
              <contact.icon className="mx-auto mb-4 text-copper" size={24} />
              <p className="text-sm font-medium text-foreground mb-1">{contact.label}</p>
              <p className="text-xs text-muted-foreground">{contact.value}</p>
              <ArrowUpRight className="mx-auto mt-4 text-muted-foreground group-hover:text-copper transition-colors" size={16} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
