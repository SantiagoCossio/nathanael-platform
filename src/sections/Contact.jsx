import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Mail } from "lucide-react";

function YoutubeIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function InstagramIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsappIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function TiktokIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function ArrowBadge({ isButtonHovered }) {
  const badgeRef = useRef(null);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const [badgeHovered, setBadgeHovered] = useState(false);

  const active = isButtonHovered || badgeHovered;

  const handlePointerMove = (e) => {
    const el = badgeRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = Math.max(-6, Math.min(6, (e.clientX - cx) * 0.4));
    const dy = Math.max(-6, Math.min(6, (e.clientY - cy) * 0.4));
    setPull({ x: dx, y: dy });
  };

  const handlePointerLeave = () => {
    setBadgeHovered(false);
    setPull({ x: 0, y: 0 });
  };

  return (
    <motion.span
      ref={badgeRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setBadgeHovered(true)}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      animate={{
        x: active ? pull.x + 3 : 0,
        y: active ? pull.y - 3 : 0,
        scale: active ? 1.15 : 1,
        rotate: active ? 45 : 0,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] transition-colors duration-200 group-hover:bg-white/20 group-hover:text-white"
    >
      {/* Halo del botoncito de la flecha */}
      <motion.span
        animate={{
          opacity: active ? 0.85 : 0,
          scale: active ? 1.35 : 0.9,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute -inset-1 rounded-full blur-sm"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary) 0%, transparent 75%)",
        }}
      />

      <ArrowUpRight size={16} strokeWidth={2} className="relative z-10" />
    </motion.span>
  );
}

function Contact() {
  const { t } = useTranslation();

  // 👇 PON AQUÍ TU CORREO Y TUS ENLACES DE REDES SOCIALES
  const EMAIL_ADDRESS = "nathanael.tech@outlook.com";
  const EMAIL_SUBJECT = encodeURIComponent("Nathanael Web");

  const SOCIAL_LINKS = [
    {
      name: "YouTube",
      href: "https://www.youtube.com/@Nathanael.tech777",
      Icon: YoutubeIcon,
    },
    {
      name: "Instagram",
      href: "https://instagram.com/tu-usuario",
      Icon: InstagramIcon,
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/573106570882",
      Icon: WhatsappIcon,
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@nathanael.dev",
      Icon: TiktokIcon,
    },
  ];

  const [buttonHovered, setButtonHovered] = useState(false);

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-20 pb-0 lg:pt-28"
    >
      {/* Filtro SVG oculto para generar distorsión orgánica tipo fluido/aceite en agua */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="akaru-liquid-flow" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.018"
              numOctaves="3"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="16s"
                values="0.008 0.018;0.013 0.025;0.008 0.018"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="62"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* z-20 asegura que esta sección y el botón estén siempre por encima del área de humo */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="border-t border-[var(--color-border)] pt-14 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1 max-w-3xl sm:mb-2 lg:mb-2"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--color-primary)]" />
              <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)] uppercase">
                {t("contact.eyebrow")}
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              {t("contact.title")}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] lg:text-lg">
              {t("contact.description")}
            </p>

            {/* Fila de acción y disponibilidad alineada en el mismo eje */}
            <div className="mt-10 flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-10">
              <motion.a
                href={`mailto:${EMAIL_ADDRESS}?subject=${EMAIL_SUBJECT}`}
                onPointerEnter={() => setButtonHovered(true)}
                onPointerLeave={() => setButtonHovered(false)}
                animate={{
                  y: buttonHovered ? -2 : 0,
                  scale: buttonHovered ? 1.015 : 1,
                }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 520, damping: 28 }}
                className="group relative inline-flex w-fit cursor-pointer select-none items-center gap-3.5 overflow-hidden rounded-full border border-[var(--color-primary)]/60 px-7 py-4 text-base font-semibold tracking-tight transition-colors duration-300 hover:border-[var(--color-primary)] hover:shadow-lg hover:shadow-[var(--color-primary)]/20"
              >
                {/* Relleno suave al pasar el puntero sobre el botón */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full bg-[var(--color-primary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    buttonHovered ? "translate-y-0" : "translate-y-full"
                  }`}
                />

                {/* Ícono de correo electrónico */}
                <Mail
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className={`relative z-10 shrink-0 transition-colors duration-200 ${
                    buttonHovered
                      ? "text-white"
                      : "text-[var(--color-primary)]"
                  }`}
                />

                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    buttonHovered ? "text-white" : ""
                  }`}
                >
                  {t("contact.cta")}
                </span>

                <ArrowBadge isButtonHovered={buttonHovered} />
              </motion.a>

              <div className="group/avail max-w-xs border-l border-[var(--color-primary)]/40 pl-4 transition-colors duration-300 hover:border-[var(--color-primary)]">
                <span className="block text-xs font-semibold tracking-[0.22em] text-[var(--color-primary)] uppercase">
                  {t("contact.availabilityLabel")}
                </span>
                <p className="mt-1.5 text-sm leading-6 text-[var(--color-text-secondary)]">
                  {t("contact.availability")}
                </p>
              </div>
            </div>

            {/* Sección discreta de redes sociales */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[var(--color-text-secondary)] uppercase">
                {t("contact.socialLabel", { defaultValue: "Social media" })}
              </span>

              <span className="h-px w-6 bg-[var(--color-border)]" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    whileHover={{ y: -2, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 480, damping: 24 }}
                    className="group/social relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/40 text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--color-primary)]/60 hover:bg-[var(--color-primary)]/12 hover:text-[var(--color-primary)]"
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Área inferior de humo / fluido iridiscente (z-10 para no interferir con el botón) */}
      <div className="relative z-10 -mt-10 h-[145px] w-full overflow-hidden sm:-mt-12 sm:h-[165px] lg:-mt-14 lg:h-[182px]">
        {/* Máscara superior suave para que el humo se vuelva casi imperceptible donde empieza el texto */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 20%, rgba(0,0,0,0.55) 45%, black 72%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 20%, rgba(0,0,0,0.55) 45%, black 72%, black 100%)",
          }}
        >
          {/* Contenedor con turbulencia líquida continua */}
          <div
            className="absolute -inset-x-24 -bottom-16 top-4"
            style={{ filter: "url(#akaru-liquid-flow)" }}
          >
            {/* Cresta luminosa superior mejorada */}
            <motion.div
              animate={{
                x: ["-10%", "10%", "-10%"],
                y: ["5%", "-7%", "5%"],
                scaleX: [1.05, 1.2, 1.05],
              }}
              transition={{
                duration: 10.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 top-6 h-28 opacity-90 blur-2xl"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--color-primary) 22%, color-mix(in srgb, var(--color-primary) 65%, #f59e0b) 50%, color-mix(in srgb, var(--color-primary) 70%, #38bdf8) 78%, transparent 100%)",
              }}
            />

            {/* Veta fluida profunda 1 */}
            <motion.div
              animate={{
                x: ["12%", "-14%", "12%"],
                y: ["-6%", "9%", "-6%"],
                rotate: [-2.5, 2.5, -2.5],
              }}
              transition={{
                duration: 13.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-x-12 top-12 bottom-0 opacity-90 blur-xl"
              style={{
                background:
                  "radial-gradient(65% 55% at 28% 58%, color-mix(in srgb, var(--color-primary) 45%, #090d16) 0%, transparent 70%), radial-gradient(60% 50% at 72% 48%, color-mix(in srgb, var(--color-primary) 58%, #1e1b4b) 0%, transparent 72%), linear-gradient(180deg, transparent 0%, rgba(7, 11, 20, 0.88) 45%, rgba(5, 8, 15, 0.96) 100%)",
              }}
            />

            {/* Remolino / humo iridiscente 1 */}
            <motion.div
              animate={{
                x: ["-18%", "24%", "-18%"],
                y: ["7%", "-11%", "7%"],
                scale: [0.95, 1.24, 0.95],
                rotate: [0, 22, 0],
              }}
              transition={{
                duration: 12.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-4 left-[12%] h-28 w-[52%] rounded-[100%] opacity-80 blur-xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 26%, color-mix(in srgb, var(--color-primary) 78%, #2dd4bf) 46%, rgba(10, 15, 28, 0.92) 64%, transparent 78%)",
              }}
            />

            {/* Remolino / humo iridiscente 2 en contracorriente */}
            <motion.div
              animate={{
                x: ["20%", "-22%", "20%"],
                y: ["-9%", "11%", "-9%"],
                scale: [1.18, 0.9, 1.18],
                rotate: [0, -20, 0],
              }}
              transition={{
                duration: 14.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-3 right-[10%] h-32 w-[55%] rounded-[100%] opacity-75 blur-xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 24%, color-mix(in srgb, var(--color-primary) 68%, #fb923c) 44%, rgba(12, 16, 30, 0.9) 62%, transparent 76%)",
              }}
            />

            {/* Filamento luminoso sedoso cruzando el humo */}
            <motion.div
              animate={{
                x: ["-16%", "16%", "-16%"],
                y: ["11%", "-9%", "11%"],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 bottom-8 h-14 opacity-70 blur-lg"
              style={{
                background:
                  "linear-gradient(90deg, transparent 8%, color-mix(in srgb, var(--color-primary) 82%, #fef3c7) 35%, color-mix(in srgb, var(--color-primary) 72%, #34d399) 65%, transparent 92%)",
              }}
            />
          </div>
        </div>

        {/* Footer sobre el fluido */}
        <footer className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-5 lg:px-12 lg:pb-6">
          <div className="flex flex-col gap-2 text-xs font-medium text-white/85 sm:flex-row sm:items-center sm:justify-between">
            <span>{t("contact.footer")}</span>
            <span>{t("contact.location")}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;