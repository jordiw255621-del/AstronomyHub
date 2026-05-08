import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type PresetId = "cosmos" | "red" | "nebula" | "dawn" | "emerald" | "custom";

export interface CustomTheme {
  background: string;
  foreground: string;
  card: string;
  primary: string;          // buttons
  primaryText: string;      // button text
  secondary: string;
  accent: string;
  icon: string;
  border: string;
}

interface ThemeState {
  preset: PresetId;
  custom: CustomTheme;
  setPreset: (p: PresetId) => void;
  setCustom: (c: CustomTheme) => void;
  resetCustom: () => void;
}

const defaultCustom: CustomTheme = {
  background: "#0B1228",
  foreground: "#ECEEF7",
  card: "#131A38",
  primary: "#F6C664",
  primaryText: "#0B1228",
  secondary: "#6EC1FF",
  accent: "#9B7BFF",
  icon: "#F6C664",
  border: "#1E274A",
};

const ThemeContext = createContext<ThemeState | null>(null);

function hexToHsl(hex: string): string {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const r = parseInt(full.substring(0, 2), 16) / 255;
  const g = parseInt(full.substring(2, 4), 16) / 255;
  const b = parseInt(full.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preset, setPresetState] = useState<PresetId>(() => {
    return (localStorage.getItem("ah:preset") as PresetId) || "cosmos";
  });
  const [custom, setCustomState] = useState<CustomTheme>(() => {
    try {
      const raw = localStorage.getItem("ah:custom");
      if (raw) return { ...defaultCustom, ...JSON.parse(raw) };
    } catch {}
    return defaultCustom;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-red", "theme-nebula", "theme-dawn", "theme-emerald");
    if (preset === "red") root.classList.add("theme-red");
    if (preset === "nebula") root.classList.add("theme-nebula");
    if (preset === "dawn") root.classList.add("theme-dawn");
    if (preset === "emerald") root.classList.add("theme-emerald");

    // Clear overrides first
    ["--background", "--foreground", "--card", "--card-foreground", "--primary",
     "--primary-foreground", "--secondary", "--accent", "--muted", "--muted-foreground",
     "--border", "--input", "--ring", "--icon", "--btn-text"].forEach((v) => root.style.removeProperty(v));

    if (preset === "custom") {
      root.style.setProperty("--background", hexToHsl(custom.background));
      root.style.setProperty("--foreground", hexToHsl(custom.foreground));
      root.style.setProperty("--card", hexToHsl(custom.card));
      root.style.setProperty("--card-foreground", hexToHsl(custom.foreground));
      root.style.setProperty("--primary", hexToHsl(custom.primary));
      root.style.setProperty("--primary-foreground", hexToHsl(custom.primaryText));
      root.style.setProperty("--btn-text", hexToHsl(custom.primaryText));
      root.style.setProperty("--secondary", hexToHsl(custom.secondary));
      root.style.setProperty("--accent", hexToHsl(custom.accent));
      root.style.setProperty("--icon", hexToHsl(custom.icon));
      root.style.setProperty("--border", hexToHsl(custom.border));
      root.style.setProperty("--input", hexToHsl(custom.border));
      root.style.setProperty("--ring", hexToHsl(custom.primary));
    }
    localStorage.setItem("ah:preset", preset);
    localStorage.setItem("ah:custom", JSON.stringify(custom));
  }, [preset, custom]);

  const value = useMemo<ThemeState>(() => ({
    preset,
    custom,
    setPreset: setPresetState,
    setCustom: setCustomState,
    resetCustom: () => setCustomState(defaultCustom),
  }), [preset, custom]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export const DEFAULT_CUSTOM_THEME = defaultCustom;
