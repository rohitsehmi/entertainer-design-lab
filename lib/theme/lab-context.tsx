"use client";

import { createContext, useContext, useLayoutEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import type { CatalogToken } from "@/foundations/tokens";
import { messages, type Locale, type Messages } from "@/lib/i18n/messages";

export type ThemeName = "light" | "dark";
export type Density = "comfortable" | "compact";

type LabContextValue = {
  theme: ThemeName;
  density: Density;
  locale: Locale;
  inspectorOpen: boolean;
  announcement: string;
  selectedToken: CatalogToken | null;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
  setDensity: (density: Density) => void;
  setLocale: (locale: Locale) => void;
  setInspectorOpen: (open: boolean) => void;
  selectToken: (token: CatalogToken | null) => void;
  announce: (message: string) => void;
  copyText: (value: string, label: string) => Promise<void>;
  t: Messages;
};

const LabContext = createContext<LabContextValue | null>(null);
const PREF_EVENT = "lab-pref";

function emit() {
  window.dispatchEvent(new Event(PREF_EVENT));
}

function write(key: string, value: string) {
  localStorage.setItem(key, value);
  emit();
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(PREF_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(PREF_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function useStored<T>(read: () => T, server: T) {
  return useSyncExternalStore(subscribe, read, () => server);
}

function readTheme(): ThemeName {
  return localStorage.getItem("lab-theme") === "dark" ? "dark" : "light";
}

function readDensity(): Density {
  return localStorage.getItem("lab-density") === "compact" ? "compact" : "comfortable";
}

function readLocale(): Locale {
  return localStorage.getItem("lab-locale") === "ar" ? "ar" : "en";
}

function readInspector(): boolean {
  const stored = localStorage.getItem("lab-inspector");
  if (stored === "open") return true;
  if (stored === "closed") return false;
  return window.matchMedia("(min-width: 1440px)").matches;
}

function applyDocument(theme: ThemeName, density: Density, locale: Locale) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.density = density;
  root.lang = locale === "ar" ? "ar" : "en";
  root.dir = locale === "ar" ? "rtl" : "ltr";
}

export function LabProvider({ children }: { children: ReactNode }) {
  const theme = useStored(readTheme, "light");
  const density = useStored(readDensity, "comfortable");
  const locale = useStored(readLocale, "en");
  const inspectorOpen = useStored(readInspector, false);
  const [announcement, setAnnouncement] = useState("");
  const [selectedToken, setSelectedToken] = useState<CatalogToken | null>(null);

  useLayoutEffect(() => {
    applyDocument(theme, density, locale);
    document.documentElement.dataset.ready = "true";
  }, [theme, density, locale]);

  const value = useMemo<LabContextValue>(() => {
    const t = messages[locale];
    return {
      theme,
      density,
      locale,
      inspectorOpen,
      announcement,
      selectedToken,
      t,
      announce: setAnnouncement,
      setTheme: (next) => {
        write("lab-theme", next);
        setAnnouncement(next === "dark" ? messages[locale].themeDark : messages[locale].themeLight);
      },
      toggleTheme: () => {
        const next = theme === "dark" ? "light" : "dark";
        write("lab-theme", next);
        setAnnouncement(next === "dark" ? messages[locale].themeDark : messages[locale].themeLight);
      },
      setDensity: (next) => {
        write("lab-density", next);
        setAnnouncement(next === "compact" ? messages[locale].densityNowCompact : messages[locale].densityNowComfortable);
      },
      setLocale: (next) => {
        write("lab-locale", next);
        setAnnouncement(next === "ar" ? messages.ar.directionNote : messages.en.layoutEnglish);
      },
      setInspectorOpen: (open) => write("lab-inspector", open ? "open" : "closed"),
      selectToken: (token) => {
        setSelectedToken(token);
        if (token) write("lab-inspector", "open");
      },
      copyText: async (text, label) => {
        try {
          await navigator.clipboard.writeText(text);
          setAnnouncement(`${messages[locale].copied} ${label}`);
        } catch {
          setAnnouncement(messages[locale].copyFailed);
        }
      },
    };
  }, [announcement, density, inspectorOpen, locale, selectedToken, theme]);

  return (
    <LabContext.Provider value={value}>
      {children}
      {announcement ? (
        <p className="lab-status type-body-small" role="status">
          {announcement}
        </p>
      ) : null}
    </LabContext.Provider>
  );
}

export function useLab() {
  const value = useContext(LabContext);
  if (!value) throw new Error("useLab must be used within LabProvider");
  return value;
}
