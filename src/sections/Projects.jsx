import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ChevronDown, Code2, Layers3 } from "lucide-react";

function Projects() {
  const { t } = useTranslation();
  const [expandedKey, setExpandedKey] = useState(null);

  const projects = [
    {
      key: "xype",
      icon: Layers3,
      featured: true,
    },
    {
      key: "personal",
      icon: Code2,
      featured: false,
    },
  ];

  const toggleProject = (key) => {
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 pt-28 pb-14 lg:px-12 lg:pt-36 lg:pb-[72px]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl lg:mb-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-primary)]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)] uppercase">
              {t("projects.eyebrow")}
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight md:text-5xl lg:text-6xl">
            {t("projects.title")}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
            {t("projects.description")}
          </p>
        </motion.div>

        {/* Interactive Project Cards Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isExpanded = expandedKey === project.key;
            const tags = t(`projects.${project.key}.tags`, {
              returnObjects: true,
            });

            return (
              <motion.article
                key={project.key}
                layout
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  opacity: { duration: 0.6, delay: index * 0.12 },
                  y: { duration: 0.6, delay: index * 0.12 },
                  layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }}
                whileHover={{ y: -4 }}
                onClick={() => toggleProject(project.key)}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleProject(project.key);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-8 transition-colors duration-500 sm:p-10 ${
                  isExpanded
                    ? "border-[var(--color-primary)] shadow-xl shadow-[var(--color-primary)]/10"
                    : "border-[var(--color-border)] hover:border-[var(--color-primary)]/70"
                }`}
              >
                {/* Background Ambient Animation (Dorado en modo claro / Azul en modo oscuro) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  {/* 1. Orbe principal con movimiento más ágil */}
                  <motion.div
                    animate={{
                      x: index === 0 ? ["-30%", "38%", "-30%"] : ["38%", "-30%", "38%"],
                      y: ["-24%", "28%", "-24%"],
                      scale: [0.95, 1.22, 0.95],
                    }}
                    transition={{
                      duration: index === 0 ? 4.8 : 5.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -top-16 left-1/4 h-72 w-72 rounded-full opacity-[0.28] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.42]"
                    style={{
                      background:
                        "radial-gradient(circle, var(--color-primary) 0%, transparent 68%)",
                    }}
                  />

                  {/* 2. Segundo orbe en contramovimiento más rápido */}
                  <motion.div
                    animate={{
                      x: index === 0 ? ["35%", "-35%", "35%"] : ["-35%", "35%", "-35%"],
                      y: ["24%", "-28%", "24%"],
                      scale: [1.12, 0.9, 1.12],
                    }}
                    transition={{
                      duration: index === 0 ? 5.6 : 4.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -bottom-16 right-1/4 h-64 w-64 rounded-full opacity-[0.22] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.35]"
                    style={{
                      background:
                        "radial-gradient(circle, var(--color-primary) 0%, transparent 68%)",
                    }}
                  />

                  {/* 3. Haz de luz continuo recorriendo el borde superior */}
                  <motion.div
                    animate={{
                      x: ["-100%", "200%"],
                    }}
                    transition={{
                      duration: index === 0 ? 5.5 : 6.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      repeatDelay: 1.5,
                    }}
                    className="absolute top-0 left-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-75"
                  />
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  {/* Top Row: Icon & Expand Indicator */}
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary)] backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--color-primary)]/60 group-hover:bg-[var(--color-primary)]/15">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>

                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-primary)]/5 text-[var(--color-text-secondary)] backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--color-primary)]/50 group-hover:text-[var(--color-primary)] ${
                        isExpanded
                          ? "rotate-180 border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                          : ""
                      }`}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </div>

                  {/* Card Header Info */}
                  <div>
                    <p className="mb-2.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)] uppercase">
                      {t(`projects.${project.key}.category`)}
                    </p>

                    <h3 className="text-3xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[var(--color-primary)] md:text-4xl">
                      {t(`projects.${project.key}.name`)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {t(`projects.${project.key}.subtitle`)}
                    </p>
                  </div>

                  {/* Expandable Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                          transition: {
                            height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.3, delay: 0.1 },
                          },
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                          transition: {
                            height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.2 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mt-7 border-t border-[var(--color-border)] pt-7">
                          <p className="text-sm leading-8 text-[var(--color-text-secondary)]">
                            {t(`projects.${project.key}.description`)}
                          </p>

                          {Array.isArray(tags) && tags.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-2">
                              {tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-primary)]/10 px-3.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] backdrop-blur-sm transition-colors duration-300 group-hover:border-[var(--color-primary)]/40"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;