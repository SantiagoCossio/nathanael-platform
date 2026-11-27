import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Workflow,
  Lightbulb,
} from "lucide-react";

const icons = {
  1: Code2,
  2: Globe,
  3: Workflow,
  4: Lightbulb,
};

function ServiceCard({ service, index, learnMore }) {
  const Icon = icons[index + 1] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--color-primary)]/60 hover:shadow-xl hover:shadow-[var(--color-primary)]/5 dark:shadow-none sm:p-6"
    >
      {/* Decorative glow on hover */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--color-primary)] opacity-0 blur-[85px] transition-opacity duration-700 group-hover:opacity-10" />

      {/* Icon Box */}
      <div className="relative mb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-primary)]/15 bg-[var(--color-primary)]/8 text-[var(--color-primary)] transition-all duration-500 group-hover:scale-105 group-hover:bg-[var(--color-primary)] group-hover:text-white">
          <Icon size={22} strokeWidth={1.65} />
        </div>
      </div>

      {/* Title & Description */}
      <div className="relative">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-[var(--color-text)] transition-colors duration-300 group-hover:text-[var(--color-primary)] sm:text-xl">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-6 text-[var(--color-text-secondary)]">
          {service.description}
        </p>
      </div>

      {/* Feature Pills */}
      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {service.features?.map((feature) => (
          <span
            key={feature}
            className="rounded-md border border-[var(--color-border)]/70 bg-[var(--color-background)] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[var(--color-text-secondary)] transition-colors duration-300 group-hover:border-[var(--color-primary)]/25"
          >
            {feature}
          </span>
        ))}
      </div>

      {/* Card Footer */}
      <div className="relative mt-auto pt-6">
        <div className="mb-4 h-px w-full bg-[var(--color-border)]/80 transition-colors duration-300 group-hover:bg-[var(--color-primary)]/30" />

        <a
          href="#contact"
          className="inline-flex items-center gap-2.5 text-xs font-semibold text-[var(--color-text)] transition-colors duration-300 group-hover:text-[var(--color-primary)] sm:text-sm"
        >
          <span>{learnMore}</span>

          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/50 transition-all duration-300 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white">
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default ServiceCard;