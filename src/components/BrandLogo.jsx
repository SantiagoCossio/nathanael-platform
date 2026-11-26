
import { useTheme } from "../context/ThemeContext";

function BrandLogo({
  size = "default",
  showTagline = false,
  showAttribution = false,
}) {
  const { theme } = useTheme();

  const sizes = {
    small: "h-8",
    default: "h-10",
    large: "h-16",
  };

  const logoStyle =
    theme === "ivory"
      ? {
          filter: "invert(1)",
          mixBlendMode: "multiply",
        }
      : {
          mixBlendMode: "screen",
        };

  return (
    <div className="flex items-center gap-3">

      <img
        src="/images/nathanael-symbol.png"
        alt="NATHANAEL symbol"
        className={`${sizes[size]} w-auto object-contain`}
        style={logoStyle}
      />

      <div className="flex flex-col">

        <span className="text-lg font-extrabold tracking-[0.22em] text-[var(--color-text)]">
          NATHANAEL
        </span>

        {showTagline && (
          <span className="text-[9px] tracking-[0.2em] text-[var(--color-text-secondary)]">
            TECHNOLOGY SOLUTIONS
          </span>
        )}

        {showAttribution && (
          <span className="text-[10px] text-[var(--color-text-secondary)]">
            By Santiago Gómez Escocio
          </span>
        )}

      </div>

    </div>
  );
}

export default BrandLogo;
