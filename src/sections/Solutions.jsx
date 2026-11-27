import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

import ServiceCard from "../components/ServiceCard";

function Solutions() {
  const { t } = useTranslation();

  const services = t("solutions.services", {
    returnObjects: true,
  });

  return (
    <section
      id="solutions"
      className="w-full overflow-hidden px-6 pt-16 pb-16 sm:px-10 lg:px-14 lg:pt-20 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex w-full flex-col items-center text-center lg:mb-12"
        >
          {/* Centered Eyebrow */}
          <div className="mb-4 grid w-full max-w-[280px] grid-cols-[1fr_auto_1fr] items-center gap-4">
            <span className="h-px w-full bg-[var(--color-primary)]/60" />

            <span className="whitespace-nowrap text-center text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)]">
              {t("solutions.eyebrow")}
            </span>

            <span className="h-px w-full bg-[var(--color-primary)]/60" />
          </div>

          {/* Centered Heading */}
          <h2 className="mx-auto w-full max-w-4xl px-4 text-center text-3xl font-extrabold leading-[1.15] tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-[46px]">
            {t("solutions.title")}
          </h2>

          {/* Centered Description */}
          <p className="mx-auto mt-4 w-full max-w-2xl px-4 text-center text-sm leading-6 text-[var(--color-text-secondary)] sm:text-base sm:leading-7">
            {t("solutions.description")}
          </p>
        </motion.div>

        {/* Services Grid: 2 columns x 2 rows */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 lg:gap-6">
          {Array.isArray(services) &&
            services.map((service, index) => {
              const { number, ...serviceContent } = service;

              return (
                <div key={service.title || index} className="h-full min-w-0">
                  <ServiceCard
                    service={serviceContent}
                    index={index}
                    learnMore={t("solutions.learnMore")}
                  />
                </div>
              );
            })}
        </div>

        {/* Compact Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] dark:shadow-none sm:px-8 sm:py-7 lg:mt-12 lg:flex-row lg:gap-8 lg:px-9 lg:py-7"
        >
          <div className="w-full min-w-0 text-center lg:text-left">
            <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.22em] text-[var(--color-primary)]">
              NATHANAEL — TECHNOLOGY SOLUTIONS
            </span>

            <h3 className="text-lg font-bold leading-snug tracking-tight text-[var(--color-text)] sm:text-xl">
              {t("solutions.cta")}
            </h3>

            
          </div>

          <a
            href="#contact"
            className="group inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-primary)] px-6 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 sm:w-auto sm:min-w-[180px]"
          >
            <span>{t("solutions.ctaAction")}</span>

            <ArrowUpRight
              size={16}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Solutions;