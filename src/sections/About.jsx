import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  Code2,
  Database,
  BriefcaseBusiness,
  GraduationCap,
  Globe,
  Layers3,
  GitBranch,
  Network,
} from "lucide-react";

const expertiseIcons = [
  Code2,
  Database,
  BriefcaseBusiness,
  Layers3,
];

function About() {
  const { t } = useTranslation();

  const highlights = t("about.highlights", {
    returnObjects: true,
  });

  const skills = t("about.skills", {
    returnObjects: true,
  });

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-8 border-b border-[var(--color-border)]/70 pb-6 lg:mb-10 lg:pb-7"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--color-primary)]" />

            <span className="text-xs font-semibold tracking-[0.22em] text-[var(--color-primary)]">
              {t("about.eyebrow")}
            </span>
          </div>

          <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-[46px]">
            {t("about.title")}
          </h2>
        </motion.div>

        {/* Balanced Two-Column Grid */}
        <div className="grid items-stretch gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-9">
          {/* Left Column: Founder Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_8px_24px_rgb(0,0,0,0.03)] dark:shadow-none md:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[var(--color-primary)] opacity-[0.07] blur-[80px]" />

            <div className="relative flex h-full flex-col justify-between">
              <div>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/8 text-[var(--color-primary)]">
                    <GraduationCap size={22} />
                  </div>

                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[var(--color-primary)]">
                    {t("about.founderLabel")}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-[var(--color-text)] md:text-[30px]">
                  Santiago Gómez Cossio
                </h3>

                <p className="mt-1.5 text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm">
                  {t("about.role")}
                </p>

                <div className="my-6 h-px bg-[var(--color-border)]" />

                <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
                  {t("about.bio")}
                </p>
              </div>

              {/* Social Links */}
              <div className="mt-8 flex flex-wrap gap-2.5 pt-2">
                <a
                  href="https://www.linkedin.com/in/santiago-g-cossio/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/60 px-4 py-2 text-xs font-medium text-[var(--color-text)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <Network size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href="https://github.com/SantiagoCossio"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/60 px-4 py-2 text-xs font-medium text-[var(--color-text)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <GitBranch size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Background + Expertise + Skills */}
          <div className="flex flex-col justify-between gap-5">
            <div className="rounded-2xl border border-[var(--color-border)]/80 bg-[var(--color-surface)]/50 p-5 md:p-6">
              <h3 className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl">
                {t("about.backgroundTitle")}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[var(--color-text-secondary)] sm:text-[13.5px]">
                {t("about.backgroundDescription")}
              </p>
            </div>

            {/* Expertise Cards (2x2) */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              {Array.isArray(highlights) &&
                highlights.map((item, index) => {
                  const Icon = expertiseIcons[index % expertiseIcons.length];

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                      }}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all hover:border-[var(--color-primary)]/70 sm:p-5"
                    >
                      <div className="mb-3 flex items-center gap-2.5">
                        <Icon
                          size={18}
                          className="shrink-0 text-[var(--color-primary)]"
                        />

                        <h4 className="text-sm font-bold text-[var(--color-text)]">
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-xs leading-5 text-[var(--color-text-secondary)]">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
            </div>

            {/* Technical Skills */}
            <div className="rounded-2xl border border-[var(--color-border)]/80 bg-[var(--color-surface)]/50 p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2">
                <Globe
                  size={16}
                  className="text-[var(--color-primary)]"
                />

                <h3 className="text-sm font-bold text-[var(--color-text)]">
                  {t("about.technologiesTitle")}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {Array.isArray(skills) &&
                  skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1 text-[11px] font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;