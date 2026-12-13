"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Button, buttonClass } from "@/components/ui/Button";
import { buildDtcgDocument, catalog, colorPrimitives, motionPrimitives, radiusPrimitives, resolveToken, spacePrimitives } from "@/foundations/tokens";
import { contrastRatio, contrastThreshold, formatRatio, sameColor } from "@/lib/accessibility/contrast";
import { contrastExpectations } from "@/lib/accessibility/pairs";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";
import { useLab } from "@/lib/theme/lab-context";

const localSections = [
  ["colour", "Colour"],
  ["type", "Type"],
  ["space", "Space"],
  ["shape", "Shape"],
  ["motion", "Motion"],
  ["themes", "Themes"],
  ["index", "Index"],
] as const;

const modes = ["light", "dark", "consumer", "premium", "partner"] as const;

function modeLabel(mode: (typeof modes)[number]) {
  if (mode === "light") return "Light";
  if (mode === "dark") return "Dark";
  return mode[0].toUpperCase() + mode.slice(1);
}

export function FoundationsExplorer() {
  const [current, setCurrent] = useState<string>("colour");

  useEffect(() => {
    const nodes = localSections
      .map(([id]) => document.getElementById(id))
      .filter((node): node is HTMLElement => node instanceof HTMLElement);
    const root = nodes[0]?.closest(".present-stage");
    const scrollRoot = root instanceof HTMLElement ? root : null;

    if (scrollRoot) {
      const stage = scrollRoot;
      const navNode = stage.querySelector(".local-nav");
      const nav = navNode instanceof HTMLElement ? navNode : null;
      function mark() {
        const bar = stage.querySelector(".local-nav-bar");
        const line = stage.getBoundingClientRect().top + (bar?.getBoundingClientRect().height ?? 48) + 24;
        let id = nodes[0]?.id ?? "colour";
        for (const node of nodes) {
          if (node.getBoundingClientRect().top <= line) id = node.id;
        }
        setCurrent(id);
      }
      function onClick(event: Event) {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (!link || !nav?.contains(link)) return;
        const id = link.getAttribute("href")?.replace(/^#/, "");
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        event.preventDefault();
        const bar = nav?.closest(".local-nav-bar");
        const offset = (bar?.getBoundingClientRect().height ?? 0) + 12;
        stage.scrollTop += target.getBoundingClientRect().top - stage.getBoundingClientRect().top - offset;
        mark();
      }
      mark();
      stage.addEventListener("scroll", mark, { passive: true });
      nav?.addEventListener("click", onClick);
      return () => {
        stage.removeEventListener("scroll", mark);
        nav?.removeEventListener("click", onClick);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <SourceCheck />
      <div className="local-nav-bar">
        <nav className="local-nav" aria-label="Foundations">
          {localSections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <ColourSection />
      <TypeSection />
      <SpaceSection />
      <ShapeSection />
      <MotionSection />
      <ThemeSection />
      <IndexSection />
    </div>
  );
}

function SourceCheck() {
  const { theme } = useLab();
  const source = resolveToken(theme === "dark" ? "dark" : "light", "--color-bg-canvas");
  const dom = useSyncExternalStore(
    (onStoreChange) => {
      const observer = new MutationObserver(onStoreChange);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return () => observer.disconnect();
    },
    () => {
      const probe = document.createElement("div");
      probe.style.backgroundColor = "var(--color-bg-canvas)";
      document.body.append(probe);
      const value = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return value;
    },
    () => "",
  );

  const agree = dom !== "" && sameColor(dom, source);
  return (
    <p className="source-check type-body-small">
      The canvas token resolves to <span className="mono">{source}</span>. The page computed{" "}
      <span className="mono">{dom || "…"}</span>. {dom ? (agree ? "They agree." : "They differ.") : null}
    </p>
  );
}

function Section({ id, title, dek, children }: { id: string; title: string; dek: string; children: ReactNode }) {
  return (
    <section id={id} className="lab-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="type-h2">
        {title}
      </h2>
      <p className="measure type-body secondary">{dek}</p>
      {children}
    </section>
  );
}

function ColourSection() {
  const lab = useLab();
  const observed = colorPrimitives.filter((token) => token.origin === "observed");
  const derived = colorPrimitives.filter((token) => token.origin === "derived" && token.group === "colour");

  return (
    <Section
      id="colour"
      title="Colour"
      dek="Read from the public homepage on 10 December 2026. The orange smiley is a mark, not small text. Dark mode and status colours are derived."
    >
      <h3 className="type-h4 group-label">Seen on the homepage</h3>
      <div className="swatch-grid">
        {observed.map((token) => (
          <Swatch key={token.css} token={token} onSelect={() => lab.selectToken({ ...token, scope: "all themes" })} />
        ))}
      </div>
      <h3 className="type-h4 group-label">Derived</h3>
      <div className="derived-grid">
        {derived.map((token) => (
          <Swatch key={token.css} token={token} onSelect={() => lab.selectToken({ ...token, scope: "all themes" })} />
        ))}
      </div>
      <div className="control-row" aria-label="Controls">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
      {modes.map((mode) => (
        <div key={mode}>
          <h3 className="type-h3 group-label">{modeLabel(mode)}</h3>
          <div className="table-wrap">
            <table className="pair-table">
              <caption className="sr-only">{modeLabel(mode)} contrast</caption>
              <thead>
                <tr>
                  <th scope="col">Sample</th>
                  <th scope="col">Pair</th>
                  <th scope="col">Ratio</th>
                  <th scope="col">Result</th>
                  <th scope="col">Note</th>
                </tr>
              </thead>
              <tbody>
                {contrastExpectations
                  .filter((pair) => pair.mode === mode)
                  .map((pair) => {
                    const foreground = resolveToken(mode, pair.fg);
                    const background = resolveToken(mode, pair.bg);
                    const ratio = contrastRatio(foreground, background);
                    const pass = ratio >= contrastThreshold(pair.kind);
                    return (
                      <tr key={pair.id}>
                        <td>
                          <div className="pair-sample" style={{ background }}>
                            {pair.kind === "text" && pass ? (
                              <span style={{ color: foreground }}>Ag</span>
                            ) : (
                              <span className="pair-ink" style={{ background: foreground }} aria-hidden="true" />
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="mono type-caption">{pair.fg}</div>
                          <div className="mono type-caption secondary">{pair.bg}</div>
                        </td>
                        <td className="mono">{formatRatio(ratio)}</td>
                        <td style={{ color: pass ? "var(--color-status-success)" : "var(--color-status-error)" }}>
                          {pass ? "Passes AA" : "Fails"}
                        </td>
                        <td className="secondary">{pair.note}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </Section>
  );
}

function Swatch({ token, onSelect }: { token: { css: string; value: string; description: string }; onSelect: () => void }) {
  const lab = useLab();
  return (
    <button
      type="button"
      className="swatch"
      onClick={() => {
        onSelect();
        void lab.copyText(`${token.css}: ${token.value}`, token.css);
      }}
    >
      <span className="swatch-chip" style={{ background: `var(${token.css})` }} />
      <span className="swatch-meta">
        <span className="mono type-caption">{token.css}</span>
        <span className="mono type-caption secondary">{token.value}</span>
      </span>
    </button>
  );
}

function TypeSection() {
  const roles = [
    ["type-display", "Display", "64 / 68", "The ENTERTAINER, at desktop size."],
    ["type-h1", "Heading 1", "40 / 48", "The name of a page."],
    ["type-h2", "Heading 2", "28 / 36", "The name of a section."],
    ["type-h3", "Heading 3", "22 / 28", "A subsection."],
    ["type-h4", "Heading 4", "18 / 24", "A small heading."],
    ["type-body-large", "Body large", "18 / 28", "The opening paragraph."],
    ["type-body", "Body", "16 / 24", "Reading text. The measure stays near sixty-six characters."],
    ["type-body-small", "Body small", "14 / 20", "Interface copy and notes."],
    ["type-caption", "Caption", "12 / 18", "Indexes, token names and timings."],
  ] as const;

  return (
    <Section
      id="type"
      title="Type"
      dek="Inter Tight for headings. Noto Sans for text. Geist Mono for token names."
    >
      <div className="rule-list">
        {roles.map(([className, name, spec, sample]) => (
          <div key={className} style={{ paddingBlock: "var(--space-16)" }}>
            <p className="type-caption secondary mono">
              {name} · {spec}
            </p>
            <p className={className} style={{ marginTop: "var(--space-8)" }}>
              {sample}
            </p>
          </div>
        ))}
      </div>
      <p className="type-body-large measure" style={{ marginTop: "var(--space-32)" }} lang="ar" dir="rtl">
        هذا نص تجريبي لفحص الخط العربي واتجاه الصفحة.
      </p>
    </Section>
  );
}

function SpaceSection() {
  return (
    <Section
      id="space"
      title="Space"
      dek="Compact changes space. The 44px target stays."
    >
      <div className="space-list">
        {spacePrimitives.map((token) => (
          <div key={token.css} className="space-row">
            <span className="mono type-caption">{token.css}</span>
            <span className="space-bar" style={{ width: `var(${token.css})` }} />
            <span className="mono type-caption secondary">{token.value}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ShapeSection() {
  return (
    <Section
      id="shape"
      title="Shape"
      dek="Corners and the page grid. Shadows are for overlays."
    >
      <div className="radius-grid">
        {radiusPrimitives.map((token) => (
          <div key={token.css} className="radius-box" style={{ borderRadius: `var(${token.css})` }}>
            <p className="mono type-caption">{token.css}</p>
            <p className="type-caption secondary">{token.value}</p>
          </div>
        ))}
      </div>
      <div className="elevation-grid">
        {["0", "1", "2", "3"].map((step) => (
          <div key={step} className="elevation-card" style={{ boxShadow: `var(--elevation-${step})` }}>
            <p className="mono type-caption">--elevation-{step}</p>
            <p className="type-body-small secondary" style={{ marginTop: "var(--space-8)" }}>
              {step === "0" ? "No shadow." : "Overlay only."}
            </p>
          </div>
        ))}
      </div>
      <div className="grid-specimen" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="grid-cell" />
        ))}
      </div>
      <p className="type-caption secondary" style={{ marginTop: "var(--space-12)" }}>
        Live grid: <span className="mono">var(--grid-columns)</span> columns, gutter <span className="mono">var(--grid-gutter)</span>.
      </p>
    </Section>
  );
}

function MotionSection() {
  const reduced = useReducedMotion();
  const { locale } = useLab();
  const [moved, setMoved] = useState(false);
  const played = useRef(false);
  const distances = motionPrimitives.filter((token) => token.css.startsWith("--motion-distance-"));
  const durations = motionPrimitives.filter((token) => token.css.startsWith("--duration-") && token.css !== "--duration-instant");
  const easings = motionPrimitives.filter((token) => token.css.startsWith("--ease-"));
  const direction = locale === "ar" ? -1 : 1;

  function replay() {
    setMoved(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setMoved(true));
    });
  }

  useEffect(() => {
    const node = document.getElementById("motion");
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || played.current) return;
        played.current = true;
        replay();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Section
      id="motion"
      title="Motion"
      dek="Distance, duration and easing, played together. Reduced motion sets them to zero."
    >
      <div className="motion-examples">
        <div className="motion-example">
          <h3 className="type-h4">Distance</h3>
          <p className="motion-note type-caption secondary">One duration. Each mark travels its own distance.</p>
          <div className="motion-rows">
            {distances.map((token) => (
              <MotionRow
                key={token.css}
                label={token.css.replace("--motion-distance-", "")}
                detail={token.description.replace(/\.$/, "")}
                distance={token.css}
                duration="--duration-emphasis"
                ease="--ease-standard"
                moved={moved}
                direction={direction}
              />
            ))}
          </div>
        </div>
        <div className="motion-example">
          <h3 className="type-h4">Duration</h3>
          <p className="motion-note type-caption secondary">One distance. Each mark takes its own time.</p>
          <div className="motion-rows">
            {durations.map((token) => (
              <MotionRow
                key={token.css}
                label={token.css.replace("--duration-", "")}
                detail={token.value}
                distance="--motion-distance-xl"
                duration={token.css}
                ease="--ease-standard"
                moved={moved}
                direction={direction}
              />
            ))}
          </div>
        </div>
        <div className="motion-example">
          <h3 className="type-h4">Easing</h3>
          <p className="motion-note type-caption secondary">One distance and duration. Each mark arrives on its own curve.</p>
          <div className="motion-rows">
            {easings.map((token) => (
              <MotionRow
                key={token.css}
                label={token.css.replace("--ease-", "")}
                detail={token.description.replace(/\.$/, "")}
                distance="--motion-distance-xl"
                duration="--duration-emphasis"
                ease={token.css}
                moved={moved}
                direction={direction}
                curve={token.value}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="motion-readout type-caption">
        {reduced ? "Reduced motion is on. These stay put." : moved ? "Played." : "At rest."}
      </p>
      <div className="control-row">
        <Button variant="secondary" onClick={replay}>
          Replay
        </Button>
        <Button variant="ghost" onClick={() => setMoved(false)}>
          Reset
        </Button>
      </div>
    </Section>
  );
}

function MotionRow({
  label,
  detail,
  distance,
  duration,
  ease,
  moved,
  direction,
  curve,
}: {
  label: string;
  detail: string;
  distance: string;
  duration: string;
  ease: string;
  moved: boolean;
  direction: 1 | -1;
  curve?: string;
}) {
  const shift = direction < 0 ? `calc(var(${distance}) * -1)` : `var(${distance})`;
  const style = {
    "--row-duration": `var(${duration})`,
    "--row-ease": `var(${ease})`,
    transform: moved ? `translate3d(${shift}, 0, 0)` : "none",
  } as CSSProperties;

  return (
    <div className="motion-row">
      <div className="motion-label">
        {curve ? <EasingCurve value={curve} /> : null}
        <p className="type-caption">{label}</p>
        <p className="type-caption secondary">{detail}</p>
      </div>
      <div className="motion-track" dir={direction < 0 ? "rtl" : "ltr"}>
        <span className="motion-ghost" style={{ insetInlineStart: `calc(4px + var(${distance}))` }} />
        <span className="motion-mark" style={style} />
      </div>
    </div>
  );
}

function EasingCurve({ value }: { value: string }) {
  const numbers = value.match(/-?\d*\.?\d+/g)?.map(Number) ?? [0, 0, 1, 1];
  const [x1, y1, x2, y2] = numbers;
  const width = 56;
  const height = 32;
  const pad = 4;
  const x = (valueX: number) => pad + valueX * (width - pad * 2);
  const y = (valueY: number) => height - pad - valueY * (height - pad * 2);
  const path = `M ${x(0)} ${y(0)} C ${x(x1)} ${y(y1)}, ${x(x2)} ${y(y2)}, ${x(1)} ${y(1)}`;
  return (
    <svg className="motion-curve" viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={value}>
      <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="var(--color-border-strong)" />
      <path d={path} fill="none" stroke="var(--color-text-primary)" strokeWidth="1.5" />
    </svg>
  );
}

function ThemeSection() {
  const lab = useLab();
  return (
    <Section
      id="themes"
      title="Themes"
      dek="Light and dark. Consumer, premium and partner are proposals."
    >
      <div className="control-row">
        <Button variant={lab.theme === "light" ? "primary" : "secondary"} onClick={() => lab.setTheme("light")}>
          Light
        </Button>
        <Button variant={lab.theme === "dark" ? "primary" : "secondary"} onClick={() => lab.setTheme("dark")}>
          Dark
        </Button>
        <Button variant={lab.density === "comfortable" ? "primary" : "secondary"} onClick={() => lab.setDensity("comfortable")}>
          Comfortable
        </Button>
        <Button variant={lab.density === "compact" ? "primary" : "secondary"} onClick={() => lab.setDensity("compact")}>
          Compact
        </Button>
      </div>
      <div className="theme-grid">
        <ProductFrame name="Consumer" theme="consumer" />
        <ProductFrame name="Premium" theme="premium" />
        <ProductFrame name="Partner" theme="partner" />
      </div>
    </Section>
  );
}

function ProductFrame({ name, theme }: { name: string; theme: "consumer" | "premium" | "partner" }) {
  return (
    <article className="product-frame" data-product-theme={theme}>
      <p className="type-caption">Proposed · {name}</p>
      <h3 className="type-h3">Sample merchant</h3>
      <p className="type-body-small" style={{ color: "var(--color-text-secondary)" }}>
        Sample offer.
      </p>
      <div className="accent-rule" aria-hidden="true" />
      <button type="button" className={buttonClass("primary", "md")}>
        Primary action
      </button>
    </article>
  );
}

function IndexSection() {
  const lab = useLab();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const groups = useMemo(() => ["all", ...Array.from(new Set(catalog.map((token) => token.group)))], []);
  const visible = catalog.filter((token) => {
    const haystack = `${token.css} ${token.value} ${token.description} ${token.scope}`.toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesGroup = group === "all" || token.group === group;
    return matchesQuery && matchesGroup;
  });

  function exportJson() {
    const blob = new Blob([JSON.stringify(buildDtcgDocument(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "entertainer-lab-tokens.dtcg.json";
    link.click();
    URL.revokeObjectURL(url);
    lab.announce("Token JSON downloaded");
  }

  return (
    <Section
      id="index"
      title="All tokens"
      dek="The list that generates the CSS."
    >
      <div className="token-tools">
        <label className="type-caption" htmlFor="token-search">
          Search tokens
        </label>
        <input
          id="token-search"
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name or value"
          type="search"
        />
        <Button variant="secondary" onClick={exportJson}>
          Export JSON
        </Button>
      </div>
      <div className="filter-row" role="group" aria-label="Token group">
        {groups.map((item) => (
          <button
            key={item}
            type="button"
            className={buttonClass(group === item ? "primary" : "ghost", "sm")}
            aria-pressed={group === item}
            onClick={() => setGroup(item)}
          >
            {item === "all" ? "All" : item === "z" ? "Z-index" : item}
          </button>
        ))}
      </div>
      <p className="type-caption secondary" aria-live="polite">
        {visible.length === 1 ? "1 token in this index" : `${visible.length} tokens in this index`}
      </p>
      {visible.length === 0 ? <p className="type-body">Nothing matches this search.</p> : (
        <div className="table-wrap">
          <table className="token-table">
            <caption className="sr-only">Token index, {visible.length} shown</caption>
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Value</th>
                <th scope="col">Layer</th>
                <th scope="col">Scope</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((token) => (
                <tr key={`${token.css}-${token.scope}-${token.layer}`}>
                  <td>
                    <button type="button" className="linkish" onClick={() => lab.selectToken(token)}>
                      {token.css}
                    </button>
                  </td>
                  <td className="mono type-caption">{token.value}</td>
                  <td>{token.layer}</td>
                  <td>{token.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}
