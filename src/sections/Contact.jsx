
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Mail } from "lucide-react";

function Contact() {
  const { t } = useTranslation();

  const email = t("contact.emailAddress");

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">

        <div className="border-t border-[var(--color-border)] pt-16 lg:pt-24">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
          >

            <div className="lg:col-span-3">
              <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-accent)]">
                {t("contact.eyebrow")}
              </span>
            </div>

            <div className="lg:col-span-9">

              <h2 className="max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
                {t("contact.title")}
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-[var(--color-muted)] lg:text-lg">
                {t("contact.description")}
              </p>

              <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

                <a
                  href={`mailto:${email}`}
                  className="group inline-flex w-fit items-center gap-4 border-b border-[var(--color-accent)] pb-3 text-base font-medium transition-opacity hover:opacity-70"
                >
                  <Mail
                    size={19}
                    strokeWidth={1.5}
                    className="text-[var(--color-accent)]"
                  />

                  {t("contact.cta")}

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                <div className="max-w-xs">
                  <span className="block text-xs font-semibold tracking-[0.2em] text-[var(--color-accent)]">
                    {t("contact.availabilityLabel")}
                  </span>

                  <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                    {t("contact.availability")}
                  </p>
                </div>

              </div>
            </div>

          </motion.div>

        </div>

        <div className="mt-28 flex flex-col gap-4 border-t border-[var(--color-border)] pt-8 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>{t("contact.footer")}</span>
          <span>{t("contact.location")}</span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
