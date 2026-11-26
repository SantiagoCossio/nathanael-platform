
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
      className="relative overflow-hidden px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Introduction */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-primary)]" />

            <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)]">
              {t("about.eyebrow")}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">

            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {t("about.title")}
            </h2>

            <p className="max-w-xl text-base leading-8 text-[var(--color-text-secondary)] lg:justify-self-end">
              {t("about.description")}
            </p>

          </div>
        </motion.div>

        {/* Founder Profile */}

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Founder Identity */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-10">

              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[var(--color-primary)] opacity-[0.07] blur-[90px]" />

              <div className="relative">

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border)] text-[var(--color-primary)]">
                  <GraduationCap size={30} />
                </div>

                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)]">
                  {t("about.founderLabel")}
                </p>

                <h3 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                  Santiago Gómez Cossio
                </h3>

                <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                  {t("about.role")}
                </p>

                <div className="my-8 h-px bg-[var(--color-border)]" />

                <p className="text-sm leading-8 text-[var(--color-text-secondary)]">
                  {t("about.bio")}
                </p>

                {/* Social Links */}

                <div className="mt-9 flex flex-wrap gap-3">

                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <Network size={17} />
                    LinkedIn
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <GitBranch size={17} />
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>

                </div>

              </div>

            </div>

          </motion.div>

          {/* Professional Background */}

          <div className="flex flex-col gap-10">

            <div>

              <h3 className="mb-3 text-2xl font-bold">
                {t("about.backgroundTitle")}
              </h3>

              <p className="max-w-2xl text-sm leading-8 text-[var(--color-text-secondary)]">
                {t("about.backgroundDescription")}
              </p>

            </div>

            {/* Expertise Cards */}

            <div className="grid gap-4 sm:grid-cols-2">

              {Array.isArray(highlights) &&
                highlights.map((item, index) => {

                  const Icon = expertiseIcons[index % expertiseIcons.length];

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                      className="rounded-xl border border-[var(--color-border)] p-6 transition-all hover:border-[var(--color-primary)]"
                    >

                      <Icon
                        size={23}
                        className="mb-5 text-[var(--color-primary)]"
                      />

                      <h4 className="text-base font-bold">
                        {item.title}
                      </h4>

                      <p className="mt-3 text-xs leading-6 text-[var(--color-text-secondary)]">
                        {item.description}
                      </p>

                    </motion.div>
                  );
                })}

            </div>

            {/* Technical Skills */}

            <div>

              <div className="mb-5 flex items-center gap-3">

                <Globe
                  size={19}
                  className="text-[var(--color-primary)]"
                />

                <h3 className="text-lg font-bold">
                  {t("about.technologiesTitle")}
                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {Array.isArray(skills) &&
                  skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      {skill}
                    </span>
                  ))}

              </div>

            </div>

          </div>

        </div>

        {/* Professional Availability */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:flex-row md:items-center md:p-10"
        >

          <div>

            <div className="mb-4 flex items-center gap-3">

              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

              <span className="text-xs font-semibold tracking-wider text-[var(--color-text-secondary)]">
                {t("about.availabilityLabel")}
              </span>

            </div>

            <h3 className="text-xl font-bold md:text-2xl">
              {t("about.availabilityTitle")}
            </h3>

            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              {t("about.availabilityDescription")}
            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:opacity-90"
          >
            {t("about.availabilityAction")}
            <ArrowUpRight size={18} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default About;
