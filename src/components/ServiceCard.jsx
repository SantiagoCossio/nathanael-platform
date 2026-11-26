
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
  const Icon = icons[index + 1];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-primary)] md:p-9"
    >
      {/* Decorative Element */}

      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--color-primary)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10" />

      <div className="relative flex items-center justify-between">

        <span className="text-sm font-semibold tracking-[0.2em] text-[var(--color-primary)]">
          {service.number}
        </span>

        <div className="rounded-xl border border-[var(--color-border)] p-3 text-[var(--color-primary)] transition-all group-hover:bg-[var(--color-primary)] group-hover:text-white">
          <Icon size={23} />
        </div>

      </div>

      <div className="relative mt-12">

        <h3 className="max-w-xs text-2xl font-bold leading-snug tracking-tight">
          {service.title}
        </h3>

        <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
          {service.description}
        </p>

      </div>

      <div className="relative mt-8 flex flex-wrap gap-2">

        {service.features.map((feature) => (
          <span
            key={feature}
            className="rounded-full border border-[var(--color-border)] px-3 py-2 text-[10px] tracking-wide text-[var(--color-text-secondary)]"
          >
            {feature}
          </span>
        ))}

      </div>

      <div className="relative mt-auto pt-10">

        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)]"
        >
          {learnMore}

          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>

      </div>

    </motion.article>
  );
}

export default ServiceCard;
