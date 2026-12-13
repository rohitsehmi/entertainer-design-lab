"use client";

import { Menu, Moon, PanelRight, Sun, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Intro } from "@/components/shell/Intro";
import { buttonClass } from "@/components/ui/Button";
import type { CatalogToken } from "@/foundations/tokens";
import { inspectorNotes } from "@/lib/inspector-notes";
import { labSections, statusCopy, type LabHref } from "@/lib/nav";
import { useLab } from "@/lib/theme/lab-context";

export function AppShell({ children }: { children: ReactNode }) {
  const lab = useLab();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") lab.setInspectorOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lab]);

  return (
    <div className="lab-frame" data-inspector={lab.inspectorOpen ? "open" : "closed"}>
      <a className="skip-link" href="#content">
        {lab.t.skip}
      </a>
      <TopBar />
      <Intro />
      <main id="content" tabIndex={-1} className="lab-main">
        {lab.locale === "ar" ? <p className="direction-note type-body-small">{lab.t.directionNote}</p> : null}
        <div className="lab-page">
          {children}
          <footer className="lab-footer type-caption">{lab.t.footer}</footer>
        </div>
      </main>
      {lab.inspectorOpen ? (
        <button type="button" className="inspector-scrim" aria-label={lab.t.close} onClick={() => lab.setInspectorOpen(false)} />
      ) : null}
      <aside className="lab-inspector" hidden={!lab.inspectorOpen} aria-label={lab.t.inspector}>
        <button type="button" className={`inspector-close ${buttonClass("ghost", "sm")}`} onClick={() => lab.setInspectorOpen(false)}>
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
          {lab.t.close}
        </button>
        <Suspense fallback={<p className="type-body-small secondary">{lab.t.inspector}</p>}>
          <InspectorBody />
        </Suspense>
      </aside>
    </div>
  );
}

function TopBar() {
  const lab = useLab();
  const dark = lab.theme === "dark";
  return (
    <header className="lab-topbar">
      <Link href="/" className="wordmark">
        <span className="wordmark-mark" aria-hidden="true" />
        <span>
          <span className="wordmark-studio">{lab.t.studio}</span>
          <span className="wordmark-lab">{lab.t.lab}</span>
        </span>
      </Link>
      <p className="lab-subject">
        <Image
          className="lab-subject-name"
          src="/assets/observed/entertainer-logo.png"
          width={375}
          height={108}
          alt={lab.t.subject}
          priority
          unoptimized
        />
      </p>
      <Suspense fallback={<SiteNav current={null} />}>
        <CurrentNav />
      </Suspense>
      <div className="top-actions">
        <button
          type="button"
          className={buttonClass("ghost", "sm")}
          aria-label={
            lab.locale === "ar" ? `${lab.t.englishShort}, ${lab.t.toEnglish}` : `${lab.t.arabicShort}, ${lab.t.toArabic}`
          }
          onClick={() => lab.setLocale(lab.locale === "ar" ? "en" : "ar")}
        >
          {lab.locale === "ar" ? lab.t.englishShort : lab.t.arabicShort}
        </button>
        <button
          type="button"
          className={`${buttonClass("ghost", "sm")} btn-icon`}
          aria-label={dark ? lab.t.themeToLight : lab.t.themeToDark}
          onClick={lab.toggleTheme}
        >
          {dark ? <Sun size={18} strokeWidth={1.5} aria-hidden="true" /> : <Moon size={18} strokeWidth={1.5} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className={buttonClass("ghost", "sm")}
          aria-label={lab.density === "compact" ? lab.t.densityToComfortable : lab.t.densityToCompact}
          onClick={() => lab.setDensity(lab.density === "compact" ? "comfortable" : "compact")}
        >
          {lab.density === "compact" ? lab.t.densityComfortable : lab.t.densityCompact}
        </button>
        <button
          type="button"
          className={`${buttonClass("ghost", "sm")} btn-icon`}
          aria-expanded={lab.inspectorOpen}
          aria-label={lab.inspectorOpen ? lab.t.hideInspector : lab.t.inspector}
          onClick={() => lab.setInspectorOpen(!lab.inspectorOpen)}
        >
          <PanelRight size={18} strokeWidth={1.5} aria-hidden="true" />
          <span className="top-label">{lab.inspectorOpen ? lab.t.hideInspector : lab.t.inspector}</span>
        </button>
        <Link href="/present" className={buttonClass("secondary", "sm")}>
          {lab.t.present}
        </Link>
      </div>
    </header>
  );
}

function CurrentNav() {
  const pathname = usePathname();
  return <SiteNav current={pathname} />;
}

function SiteNav({ current }: { current: string | null }) {
  const lab = useLab();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const open = current !== null && openedFor === current;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (document.querySelector("dialog[open]")) return;
      setOpenedFor(null);
      const toggle = toggleRef.current;
      if (toggle && getComputedStyle(toggle).display !== "none") toggle.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="lab-nav" aria-label={lab.t.navLabel} data-open={open ? "true" : "false"}>
      <button
        ref={toggleRef}
        type="button"
        className={`nav-toggle ${buttonClass("ghost", "sm")}`}
        aria-expanded={open}
        onClick={() => setOpenedFor(open ? null : current)}
      >
        <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
        {open ? lab.t.closeSections : lab.t.openSections}
      </button>
      <ul className="nav-list">
        {labSections.map((section) => {
          const active = current === section.href;
          return (
            <li key={section.href}>
              <Link
                href={section.href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-label">{lab.locale === "ar" ? section.titleAr : section.short}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function InspectorBody() {
  const pathname = usePathname();
  const lab = useLab();
  const note = inspectorNotes[pathname as LabHref] ?? inspectorNotes["/"];
  const token = lab.selectedToken;

  return (
    <div>
      <p className="inspector-kicker type-caption">{lab.t.inspector}</p>
      {token ? <TokenDetail token={token} /> : (
        <>
          <h2 className="type-h4">{note.title}</h2>
          <p className="inspector-body type-body-small">{note.body}</p>
        </>
      )}
      <LiveReadout />
    </div>
  );
}

const liveTokens = [
  { id: "canvas", name: "--color-bg-canvas", kind: "paint" },
  { id: "text", name: "--color-text-primary", kind: "paint" },
  { id: "action", name: "--color-action-primary", kind: "paint" },
  { id: "duration", name: "--duration-standard", kind: "time" },
  { id: "distance", name: "--motion-distance-lg", kind: "length" },
] as const;

type LiveRow = { id: string; name: string; resolved: string };

function readLiveRows(): LiveRow[] {
  const probe = document.createElement("div");
  probe.style.position = "absolute";
  probe.style.pointerEvents = "none";
  probe.style.visibility = "hidden";
  document.body.append(probe);
  const style = getComputedStyle(probe);
  const rows = liveTokens.map((token) => {
    if (token.kind === "paint") {
      probe.style.backgroundColor = `var(${token.name})`;
      return { id: token.id, name: token.name, resolved: style.backgroundColor };
    }
    if (token.kind === "time") {
      probe.style.transitionDuration = `var(${token.name})`;
      return { id: token.id, name: token.name, resolved: style.transitionDuration };
    }
    probe.style.width = `var(${token.name})`;
    return { id: token.id, name: token.name, resolved: style.width };
  });
  probe.remove();
  return rows;
}

function LiveReadout() {
  const lab = useLab();
  const listRef = useRef<HTMLDListElement>(null);
  const rowsRef = useRef<LiveRow[]>([]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    function paint() {
      const rows = readLiveRows();
      rowsRef.current = rows;
      for (const row of rows) {
        const holder = list?.querySelector<HTMLElement>(`[data-token="${row.id}"]`);
        const value = list?.querySelector<HTMLElement>(`[data-value="${row.id}"]`);
        const swatch = list?.querySelector<HTMLElement>(`[data-swatch="${row.id}"]`);
        if (holder) holder.dataset.resolved = row.resolved;
        if (value) value.textContent = row.resolved;
        if (swatch) swatch.style.background = row.resolved;
      }
    }

    paint();
    const observer = new MutationObserver(paint);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-density", "lang", "dir"],
    });
    return () => observer.disconnect();
  }, [lab.theme, lab.density, lab.locale]);

  return (
    <div className="inspector-live">
      <p className="inspector-kicker type-caption">Live on this page</p>
      <dl ref={listRef} className="token-meta type-body-small">
        <div>
          <dt className="type-caption">Theme</dt>
          <dd className="mono">{lab.theme}</dd>
        </div>
        <div>
          <dt className="type-caption">Density</dt>
          <dd className="mono">{lab.density}</dd>
        </div>
        <div>
          <dt className="type-caption">Language</dt>
          <dd className="mono">{lab.locale}</dd>
        </div>
        {liveTokens.map((token) => (
          <div key={token.id} data-token={token.id}>
            <dt className="type-caption mono">{token.name}</dt>
            <dd className="mono" data-value={token.id} />
            {token.kind === "paint" ? <span className="inspector-swatch" data-swatch={token.id} aria-hidden="true" /> : null}
          </div>
        ))}
      </dl>
      <div className="control-row">
        <button
          type="button"
          className={buttonClass("secondary", "sm")}
          onClick={() => {
            const lines = [
              `theme ${lab.theme}`,
              `density ${lab.density}`,
              `locale ${lab.locale}`,
              ...rowsRef.current.map((row) => `${row.name} ${row.resolved}`),
            ];
            void lab.copyText(lines.join("\n"), "readout");
          }}
        >
          Copy readout
        </button>
      </div>
    </div>
  );
}

function TokenDetail({ token }: { token: CatalogToken }) {
  const lab = useLab();
  return (
    <div>
      <h2 className="type-h4 mono">{token.css}</h2>
      <p className="inspector-body type-body-small">{token.description}</p>
      <dl className="token-meta type-body-small">
        <div>
          <dt className="type-caption">Value</dt>
          <dd className="mono">{token.value}</dd>
        </div>
        <div>
          <dt className="type-caption">Layer</dt>
          <dd>{token.layer}</dd>
        </div>
        <div>
          <dt className="type-caption">Scope</dt>
          <dd>{token.scope}</dd>
        </div>
        <div>
          <dt className="type-caption">Origin</dt>
          <dd>{token.origin}</dd>
        </div>
        <div>
          <dt className="type-caption">Status</dt>
          <dd>{token.status}</dd>
        </div>
      </dl>
      <div className="control-row">
        <button type="button" className={buttonClass("secondary", "sm")} onClick={() => lab.copyText(token.css, token.css)}>
          Copy name
        </button>
        <button type="button" className={buttonClass("secondary", "sm")} onClick={() => lab.copyText(token.value, token.css)}>
          Copy value
        </button>
      </div>
    </div>
  );
}

export function sectionStatus(status: (typeof labSections)[number]["status"], locale: "en" | "ar") {
  return statusCopy[status][locale];
}
