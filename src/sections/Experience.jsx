
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  Database,
  Users,
  Headset,
} from "lucide-react";

const experienceIcons = [Database, Users, Headset];

function Experience() {
  const { t } = useTranslation();

  const entries = t("experience.entries", {
    returnObjects: true,
  });

  return (
    <section
      id="experience"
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
              {t("experience.eyebrow")}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {t("experience.title")}
            </h2>

            <p className="max-w-xl text-base leading-8 text-[var(--color-text-secondary)] lg:justify-self-end">
              {t("experience.description")}
            </p>
          </div>
        </motion.div>

        {/* Professional Timeline */}

        <div className="border-t border-[var(--color-border)]">

          {Array.isArray(entries) &&
            entries.map((entry, index) => {
              const Icon = experienceIcons[index % experienceIcons.length];

              return (
                <motion.article
                  key={entry.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="grid gap-6 border-b border-[var(--color-border)] py-10 md:grid-cols-[220px_1fr] md:gap-12 lg:grid-cols-[280px_1fr] lg:py-14"
                >

                  {/* Company and Period */}

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="text-[var(--color-primary)]"
                      />

                      <span className="text-xs font-semibold tracking-wider text-[var(--color-text-secondary)]">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight">
                      {entry.company}
                    </h3>
                  </div>

                  {/* Role and Details */}

                  <div>
                    <h4 className="text-xl font-bold tracking-tight md:text-2xl">
                      {entry.role}
                    </h4>

                    <p className="mt-4 max-w-3xl text-sm leading-8 text-[var(--color-text-secondary)]">
                      {entry.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                      {Array.isArray(entry.skills) &&
                        entry.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-medium text-[var(--color-text-secondary)]"
                          >
                            {skill}
                          </span>
                        ))}
                    </div>
                  </div>

                </motion.article>
              );
            })}

        </div>

        {/* Education */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)]">
              {t("experience.educationLabel")}
            </p>

            <h3 className="mt-3 text-xl font-bold">
              {t("experience.educationTitle")}
            </h3>

            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              {t("experience.educationDescription")}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-3 text-sm font-semibold transition-all duration-300 hover:gap-5 hover:text-[var(--color-primary)]"
          >
            {t("experience.cta")}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;
