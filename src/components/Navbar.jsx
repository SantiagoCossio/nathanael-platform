import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import BrandLogo from "./BrandLogo";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "pt", label: "Português" },
  ];

  const navigation = [
    { label: t("navbar.home"), href: "#home" },
    { label: t("navbar.solutions"), href: "#solutions" },
    { label: t("navbar.about"), href: "#about" },
    { label: t("navbar.projects"), href: "#projects" },
    { label: t("navbar.contact"), href: "#contact" },
  ];

  const currentLanguage = i18n.resolvedLanguage || i18n.language;
  const languageCode = currentLanguage.split("-")[0];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setLanguageOpen(false);
    setMenuOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  const navLinkClass =
    "group relative flex h-[44px] items-center justify-center whitespace-nowrap rounded-lg px-4 text-sm font-medium text-[var(--color-text-secondary)] transition-all duration-300 hover:bg-gradient-to-b hover:from-[var(--color-primary)]/20 hover:via-[var(--color-primary)]/10 hover:to-transparent hover:text-[var(--color-primary)]";

  const mobileLinkClass =
    "group relative flex min-h-[54px] w-full items-center rounded-xl border border-transparent px-5 py-3 text-base font-medium text-[var(--color-text-secondary)] transition-all duration-300 ease-out hover:border-[var(--color-primary)]/40 hover:bg-gradient-to-b hover:from-[var(--color-primary)]/25 hover:via-[var(--color-primary)]/12 hover:to-[var(--color-primary)]/5 hover:text-[var(--color-primary)] active:scale-[0.98] active:border-[var(--color-primary)]/40 active:bg-gradient-to-b active:from-[var(--color-primary)]/25 active:via-[var(--color-primary)]/12 active:to-[var(--color-primary)]/5 active:text-[var(--color-primary)] focus-visible:border-[var(--color-primary)]/40 focus-visible:bg-gradient-to-b focus-visible:from-[var(--color-primary)]/25 focus-visible:via-[var(--color-primary)]/12 focus-visible:to-[var(--color-primary)]/5 focus-visible:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation";

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-12">
        {/* BRAND */}
        <a
          href="#home"
          aria-label="NATHANAEL home"
          className="flex shrink-0 items-center"
        >
          <BrandLogo size="small" />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center justify-center gap-2 lg:flex xl:gap-4">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={navLinkClass}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          {/* LANGUAGE SELECTOR */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen(!languageOpen)}
              className="flex h-[44px] min-w-[96px] items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              aria-label="Select language"
              aria-expanded={languageOpen}
              aria-haspopup="true"
            >
              <Languages size={16} className="shrink-0" />
              <span>{languageCode.toUpperCase()}</span>
              <ChevronDown
                size={14}
                className={`shrink-0 transition-transform duration-300 ${
                  languageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {languageOpen && (
              <div className="absolute right-0 top-[54px] z-50 w-[170px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-xl">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={`w-full rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors duration-200 hover:bg-[var(--color-background)] hover:text-[var(--color-primary)] ${
                      languageCode === language.code
                        ? "bg-[var(--color-background)] font-semibold text-[var(--color-primary)]"
                        : "text-[var(--color-text)]"
                    }`}
                  >
                    {language.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* THEME BUTTON */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {theme === "midnight" ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>

          {/* CONTACT BUTTON */}
          <a
            href="#contact"
            className="group ml-1 inline-flex h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
          >
            <span>{t("navbar.contactAction")}</span>
            <ArrowUpRight
              size={16}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:border-[var(--color-primary)] active:bg-[var(--color-primary)]/10 active:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-84px)] overflow-y-auto overscroll-contain border-t border-[var(--color-border)] bg-[var(--color-background)] px-5 py-6 shadow-2xl sm:px-8 sm:py-8 lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-[520px] flex-col gap-2">
            {/* MOBILE LINKS */}
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  <span className="transition-transform duration-300 group-active:translate-x-1">
                    {item.label}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-active:translate-x-0.5 group-active:-translate-y-0.5 group-active:opacity-100"
                  />
                </a>
              ))}
            </div>

            {/* MOBILE CONTACT BUTTON */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="group mt-4 flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98] active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 touch-manipulation"
            >
              <span>{t("navbar.contactAction")}</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* MOBILE SETTINGS */}
            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              {/* LANGUAGE LABEL */}
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">
                <Languages size={15} />
                <span>Language</span>
              </div>

              {/* MOBILE LANGUAGE SELECTOR */}
              <div className="grid grid-cols-3 gap-2">
                {languages.map((language) => {
                  const isActive = languageCode === language.code;

                  return (
                    <button
                      key={language.code}
                      type="button"
                      onClick={() => changeLanguage(language.code)}
                      aria-label={`Change language to ${language.label}`}
                      aria-pressed={isActive}
                      className={`flex min-h-[48px] min-w-0 items-center justify-center rounded-xl border px-2 py-3 text-center text-xs font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)] shadow-sm"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] active:scale-[0.97] active:border-[var(--color-primary)] active:bg-[var(--color-primary)]/15 active:text-[var(--color-primary)]"
                      }`}
                    >
                      <span className="block min-w-0 break-words">
                        {language.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SEPARATE THEME BUTTON - MINIMALIST */}
              <div className="mt-7 flex items-center justify-between border-t border-[var(--color-border)] pt-5">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">
                  Appearance
                </span>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] active:scale-90 active:border-[var(--color-primary)] active:bg-[var(--color-primary)]/15 active:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation"
                >
                  {theme === "midnight" ? (
                    <Sun size={19} />
                  ) : (
                    <Moon size={19} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;