"use client";

import * as React from "react";
import { CORE_THEMES, type CoreTheme } from "../themes";
import { Check, ChevronDown } from "../icons";
import { cn } from "../lib/cn";

const THEME_META: Record<CoreTheme, { label: string; swatch: string }> = {
  default: { label: "Padrão", swatch: "#09090b" },
  komanda: { label: "Komanda", swatch: "#880d2b" },
  alacarte: { label: "À La Carte", swatch: "#065f46" },
  cobalt: { label: "Cobalt", swatch: "#1d4ed8" },
};

function SunRaysIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4.6" />
      <polygon points="12,1.5 13.3,4.8 10.7,4.8" />
      <polygon points="12,22.5 13.3,19.2 10.7,19.2" />
      <polygon points="1.5,12 4.8,10.7 4.8,13.3" />
      <polygon points="22.5,12 19.2,10.7 19.2,13.3" />
      <polygon points="4.6,4.6 7.8,6 6,7.8" />
      <polygon points="19.4,19.4 16.2,18 18,16.2" />
      <polygon points="19.4,4.6 18,7.8 16.2,6" />
      <polygon points="4.6,19.4 6,16.2 7.8,18" />
    </svg>
  );
}

function MoonStarsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Lua crescente */}
      <path d="M15.6 3.2a8.8 8.8 0 1 0 5.2 14.3 7.2 7.2 0 0 1-5.2-14.3Z" />
      {/* Estrela maior */}
      <path d="M12.4 5.4 13.1 7.3 15 8l-1.9.7-.7 1.9-.7-1.9L9.8 8l1.9-.7.7-1.9Z" />
      {/* Estrela menor */}
      <path d="M16.4 10.2 16.8 11.3 17.9 11.7l-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4.4-1.1Z" />
      {/* Ponto de brilho */}
      <circle cx="10.2" cy="11.6" r="0.75" />
    </svg>
  );
}

export interface ThemeSwitcherProps {
  themes?: readonly CoreTheme[];
  defaultTheme?: CoreTheme;
  defaultDark?: boolean;
  persist?: boolean;
  storageKey?: string;
  showThemeSelector?: boolean;
  showModeToggle?: boolean;
  className?: string;
}

export function ThemeSwitcher({
  themes = CORE_THEMES,
  defaultTheme = "default",
  defaultDark = false,
  persist = true,
  storageKey = "core-ui-theme",
  showThemeSelector = true,
  showModeToggle = true,
  className,
}: ThemeSwitcherProps) {
  const [theme, setTheme] = React.useState<CoreTheme>(defaultTheme);
  const [isDark, setIsDark] = React.useState<boolean>(defaultDark);
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
    if (!persist) return;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          theme?: CoreTheme;
          isDark?: boolean;
        };
        if (parsed.theme && themes.includes(parsed.theme)) {
          setTheme(parsed.theme);
        }
        if (typeof parsed.isDark === "boolean") {
          setIsDark(parsed.isDark);
        }
      }
    } catch {
      // Ignora indisponibilidade de storage
    }
  }, [persist, storageKey, themes]);

  React.useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    if (theme === "default") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }

    root.classList.toggle("dark", isDark);

    if (persist) {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ theme, isDark }));
      } catch {
        // Ignora erro de escrita
      }
    }
  }, [theme, isDark, mounted, persist, storageKey]);

  React.useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const activeMeta = THEME_META[theme] ?? { label: theme, swatch: "#09090b" };

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {/* Dropdown de temas */}
      {showThemeSelector && (
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
              style={{
                backgroundColor:
                  theme === "default" && isDark ? "#fafafa" : activeMeta.swatch,
              }}
            />
            <span>{activeMeta.label}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </button>

          {open && (
            <div
              role="listbox"
              aria-label="Selecionar tema"
              className="absolute right-0 z-50 mt-1.5 w-44 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-lg"
            >
              {themes.map((item) => {
                const meta = THEME_META[item] ?? {
                  label: item,
                  swatch: "#09090b",
                };
                const selected = theme === item;

                return (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setTheme(item);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs transition-colors",
                      selected
                        ? "bg-[var(--bg-subtle)] font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                        style={{
                          backgroundColor:
                            item === "default" && isDark
                              ? "#fafafa"
                              : meta.swatch,
                        }}
                      />
                      <span>{meta.label}</span>
                    </span>
                    {selected && (
                      <Check className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Pill Switch Claro / Escuro */}
      {showModeToggle && (
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          onClick={() => setIsDark((prev) => !prev)}
          className={cn(
            "relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]",
            isDark
              ? "border border-[var(--border-strong)] bg-[#09090b]"
              : "border border-transparent bg-[var(--accent-primary)]"
          )}
        >
          {/* Sol (visível à esquerda no modo claro) */}
          <SunRaysIcon
            className={cn(
              "pointer-events-none absolute left-1.5 h-5 w-5 text-[var(--accent-foreground)] transition-all duration-300",
              isDark ? "scale-75 opacity-0" : "scale-100 opacity-100"
            )}
          />

          {/* Lua com estrelas (visível à direita no modo escuro) */}
          <MoonStarsIcon
            className={cn(
              "pointer-events-none absolute right-1.5 h-5 w-5 text-white transition-all duration-300",
              isDark ? "scale-100 opacity-100" : "scale-75 opacity-0"
            )}
          />

          {/* Círculo deslizante */}
          <span
            className={cn(
              "pointer-events-none block h-6 w-6 rounded-full shadow-sm transition-transform duration-300 ease-out",
              isDark
                ? "translate-x-0 bg-white"
                : "translate-x-8 bg-[var(--accent-foreground)]"
            )}
          />
        </button>
      )}
    </div>
  );
}