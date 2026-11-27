import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

function Hero() {
  const { t } = useTranslation();

  const title = t("hero.title").split(" ");
  const titleStart = title.slice(0, -2).join(" ");
  const titleAccent = title.slice(-2).join(" ");

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-24 pt-32 sm:px-8 lg:px-12"
    >
      <div className="relative mx-auto grid w-full max-w-[1240px] items-center justify-items-center gap-14 lg:grid-cols-2 lg:gap-20 xl:gap-24">
        {/* TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex w-full max-w-[560px] flex-col items-center text-center"
        >
          <div className="mb-8 flex items-center justify-center gap-3">
            <span className="h-px w-10 shrink-0 bg-[var(--color-primary)]" />

            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)] sm:tracking-[0.25em]">
              {t("hero.eyebrow")}
            </p>

            <span className="h-px w-10 shrink-0 bg-[var(--color-primary)]" />
          </div>

          <h1 className="w-full break-words text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            {titleStart}{" "}
            <span className="text-[var(--color-primary)]">
              {titleAccent}
            </span>
          </h1>

          <p className="mt-7 w-full max-w-[490px] text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
            {t("hero.description")}
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#solutions"
              className="group flex min-h-[54px] w-full max-w-[240px] items-center justify-center gap-3 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-7 py-4 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:opacity-90"
            >
              <span>{t("hero.primaryAction")}</span>

              <ArrowUpRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#about"
              className="flex min-h-[54px] w-full max-w-[240px] items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-7 py-4 text-center text-sm font-semibold transition-all duration-300 hover:border-[var(--color-primary)]"
            >
              {t("hero.secondaryAction")}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
          </div>
        </motion.div>

        {/* FOUNDER VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[490px] items-center justify-center px-5 sm:px-7"
        >
          {/* Outer frame */}
          <div className="pointer-events-none absolute inset-x-5 inset-y-0 rounded-[2rem] border border-[var(--color-primary)]/30 sm:inset-x-7" />

          {/* Portrait and compact integrated base */}
          <div className="relative m-3 flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
            <div className="relative aspect-[4/4.9] w-full overflow-hidden">
              <img
                src="/images/founder.jpeg"
                alt="Santiago Gómez Cossio, founder of NATHANAEL"
                className="h-full w-full object-cover object-[50%_20%]"
              />
              {/* Soft edge fade into the base */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--color-surface)]/80 to-transparent" />
            </div>

            {/* Compact subtle base */}
            <div className="relative flex h-14 w-full shrink-0 items-center justify-center border-t border-[var(--color-primary)]/15 bg-gradient-to-b from-[var(--color-primary)]/12 to-[var(--color-surface)] px-6 sm:h-16">
              <span className="h-[3px] w-8 rounded-full bg-[var(--color-primary)]/40" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;