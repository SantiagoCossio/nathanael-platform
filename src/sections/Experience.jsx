import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Users,
  Headset,
  GraduationCap,
} from "lucide-react";

const experienceIcons = [Database, Users, Headset];

function Experience() {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const rawEntries = t("experience.entries", {
    returnObjects: true,
  });
  const entries = Array.isArray(rawEntries) ? rawEntries : [];

  useEffect(() => {
    if (selectedIndex >= entries.length && entries.length > 0) {
      setSelectedIndex(0);
    }
  }, [entries.length, selectedIndex]);

  const activeEntry = entries[selectedIndex] || entries[0];
  const ActiveIcon =
    experienceIcons[selectedIndex % experienceIcons.length] || Database;

  const handlePrev = () => {
    if (!entries.length) return;
    setSelectedIndex((prev) => (prev === 0 ? entries.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!entries.length) return;
    setSelectedIndex((prev) => (prev === entries.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 pt-16 pb-8 lg:px-12 lg:pt-20 lg:pb-10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Introduction — Mayor separación respecto a la parte inferior */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl lg:mb-20"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-primary)]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)] uppercase">
              {t("experience.eyebrow")}
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            {t("experience.title")}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
            {t("experience.description")}
          </p>
        </motion.div>

        {/* Main Grid: Left Column & Right Detail Box matched in height */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-stretch lg:gap-12">
          {/* Left Column: Minimalist List + Education spanning full height */}
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
              {entries.map((entry, index) => {
                const Icon = experienceIcons[index % experienceIcons.length];
                const isSelected = index === selectedIndex;

                return (
                  <button
                    key={`${entry.company}-${index}`}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-pressed={isSelected}
                    className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors duration-300"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                        className={`shrink-0 transition-colors duration-300 ${
                          isSelected
                            ? "text-[var(--color-primary)]"
                            : "text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)]"
                        }`}
                      />

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span
                            className={`text-sm font-bold tracking-tight transition-colors duration-300 ${
                              isSelected
                                ? "text-[var(--color-primary)]"
                                : "group-hover:text-[var(--color-primary)]"
                            }`}
                          >
                            {entry.company}
                          </span>
                          {entry.period && (
                            <span className="text-xs text-[var(--color-text-secondary)]">
                              · {entry.period}
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 truncate text-xs text-[var(--color-text-secondary)] sm:text-sm">
                          {entry.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        isSelected
                          ? "scale-110 bg-[var(--color-primary)]"
                          : "bg-transparent group-hover:bg-[var(--color-primary)]/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Education — Alineada abajo para igualar la altura del recuadro derecho */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="border-t border-[var(--color-border)]/60 pt-4"
            >
              <div className="flex items-center gap-2">
                <GraduationCap
                  size={17}
                  strokeWidth={1.6}
                  className="text-[var(--color-primary)]"
                />
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)] uppercase">
                  {t("experience.educationLabel")}
                </p>
              </div>

              <h3 className="mt-1.5 text-base font-bold tracking-tight sm:text-lg">
                {t("experience.educationTitle")}
              </h3>

              <p className="mt-1 text-xs leading-6 text-[var(--color-text-secondary)] sm:text-sm">
                {t("experience.educationDescription")}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Fixed-size Detail Box (Mismo tamaño al cambiar de experiencia) */}
          {activeEntry && (
            <div className="relative flex h-[350px] w-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] p-6 sm:h-[320px] sm:p-7">
              {/* Sutil resplandor ambiental adaptativo al tema */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-[0.16] blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, var(--color-primary) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10 flex h-full flex-col">
                {/* Header bar fijo */}
                <div className="mb-4 flex shrink-0 items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ActiveIcon
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-[var(--color-primary)]"
                    />
                    <span className="truncate text-xs font-semibold tracking-[0.18em] text-[var(--color-primary)] uppercase">
                      {activeEntry.company}
                    </span>
                    {activeEntry.period && (
                      <span className="hidden truncate text-xs text-[var(--color-text-secondary)] sm:inline">
                        / {activeEntry.period}
                      </span>
                    )}
                  </div>

                  {entries.length > 1 && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Experiencia anterior"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Siguiente experiencia"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Contenido intercambiable dentro de un contenedor de altura fija */}
                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeEntry.company}-${selectedIndex}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-full flex-col justify-between"
                    >
                      <div className="overflow-y-auto pr-1">
                        <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                          {activeEntry.role}
                        </h3>

                        <p className="mt-2.5 text-sm leading-6 text-[var(--color-text-secondary)]">
                          {activeEntry.description}
                        </p>
                      </div>

                      {Array.isArray(activeEntry.skills) &&
                        activeEntry.skills.length > 0 && (
                          <div className="mt-4 flex shrink-0 flex-wrap gap-2 border-t border-[var(--color-border)] pt-3.5">
                            {activeEntry.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-[var(--color-border)] bg-[var(--color-primary)]/[0.07] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;