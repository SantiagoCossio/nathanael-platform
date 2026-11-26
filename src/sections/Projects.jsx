
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Code2, Layers3 } from "lucide-react";

function Projects() {
  const { t } = useTranslation();

  const projects = [
    {
      number: "01",
      key: "xype",
      icon: Layers3,
      featured: true,
    },
    {
      number: "02",
      key: "personal",
      icon: Code2,
      featured: false,
    },
  ];

  return (
    <section
      id="projects"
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
              {t("projects.eyebrow")}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {t("projects.title")}
            </h2>

            <p className="max-w-xl text-base leading-8 text-[var(--color-text-secondary)] lg:justify-self-end">
              {t("projects.description")}
            </p>
          </div>
        </motion.div>

        {/* Project List */}

        <div className="border-t border-[var(--color-border)]">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const tags = t(`projects.${project.key}.tags`, {
              returnObjects: true,
            });

            return (
              <motion.article
                key={project.key}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group grid gap-8 border-b border-[var(--color-border)] py-12 lg:grid-cols-[100px_1fr_1.2fr] lg:gap-12 lg:py-16"
              >
                {/* Project Number */}

                <div className="flex items-start justify-between lg:block">
                  <span className="text-sm font-medium tracking-widest text-[var(--color-text-secondary)]">
                    / {project.number}
                  </span>

                  <Icon
                    size={24}
                    strokeWidth={1.4}
                    className="text-[var(--color-primary)] lg:hidden"
                  />
                </div>

                {/* Project Identity */}

                <div>
                  <div className="mb-4 hidden lg:block">
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-[var(--color-primary)]"
                    />
                  </div>

                  <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)]">
                    {t(`projects.${project.key}.category`)}
                  </p>

                  <h3 className="text-3xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[var(--color-primary)] md:text-4xl">
                    {t(`projects.${project.key}.name`)}
                  </h3>

                  <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                    {t(`projects.${project.key}.subtitle`)}
                  </p>
                </div>

                {/* Project Description */}

                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <p className="max-w-xl text-sm leading-8 text-[var(--color-text-secondary)]">
                      {t(`projects.${project.key}.description`)}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
                      {Array.isArray(tags) &&
                        tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium text-[var(--color-text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex w-fit items-center gap-3 text-sm font-semibold transition-all duration-300 hover:gap-5 hover:text-[var(--color-primary)]"
                  >
                    {t("projects.cta")}
                    <ArrowUpRight size={17} />
                  </a>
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
