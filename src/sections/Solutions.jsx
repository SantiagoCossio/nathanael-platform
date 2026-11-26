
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
      className="relative overflow-hidden px-6 py-28 lg:px-12 lg:py-36"
    >

      <div className="mx-auto max-w-[1440px]">

        {/* Section Header */}

        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="mb-6 flex items-center gap-3">

              <span className="h-px w-10 bg-[var(--color-primary)]" />

              <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)]">
                {t("solutions.eyebrow")}
              </span>

            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {t("solutions.title")}
            </h2>

          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-xl text-base leading-8 text-[var(--color-text-secondary)] lg:justify-self-end"
          >
            {t("solutions.description")}
          </motion.p>

        </div>

        {/* Services Grid */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {Array.isArray(services) &&
            services.map((service, index) => (
              <ServiceCard
                key={service.number}
                service={service}
                index={index}
                learnMore={t("solutions.learnMore")}
              />
            ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:flex-row md:items-center md:p-10"
        >

          <div>

            <p className="text-xl font-bold md:text-2xl">
              {t("solutions.cta")}
            </p>

            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              NATHANAEL — Technology Solutions
            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:opacity-90"
          >
            {t("solutions.ctaAction")}
            <ArrowUpRight size={18} />
          </a>

        </motion.div>

      </div>

    </section>
  );
}

export default Solutions;
