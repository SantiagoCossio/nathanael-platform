
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";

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
          className="relative mx-auto w-full max-w-[490px] px-5 sm:px-7"
        >
          {/* Outer frame */}
          <div className="absolute inset-0 rounded-[2rem] border border-[var(--color-primary)]/30" />

          {/* Portrait and information card */}
          <div className="relative m-3 overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">

            <div className="aspect-[4/4.5] w-full overflow-hidden">
              <img
                src="/public/images/founder.jpeg"
                alt="Santiago Gómez Cossio, founder of NATHANAEL"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-7 text-center sm:px-8">
            
            </div>
          </div>

        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#solutions"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)] lg:flex"
      >
        <span className="text-[9px] tracking-[0.25em]">
          {t("").toUpperCase()}
        </span>

        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
} 

export default Hero;
