"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { animate } from "motion";
import { OfferCard } from "@/components/product/OfferCard";
import { RedemptionFeedback } from "@/components/product/RedemptionFeedback";
import { specimenFor } from "@/components/product/specimens";
import { Button, buttonClass } from "@/components/ui/Button";
import { tokenEase } from "@/lib/motion/gsap-ease";
import { readMotionTokens } from "@/lib/motion/read-tokens";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";
import { useLab } from "@/lib/theme/lab-context";

const studies = [
  {
    id: "redemption",
    name: "Redemption",
    library: "GSAP",
    property: "translateY",
    tokens: ["--duration-emphasis", "--ease-entrance", "--motion-distance-lg"],
    rationale: "GSAP moves the result up.",
  },
  {
    id: "favourite",
    name: "Favourite",
    library: "Motion",
    property: "opacity",
    tokens: ["--duration-feedback", "--ease-standard"],
    rationale: "Motion fades the saved line.",
  },
  {
    id: "loading",
    name: "Loading",
    library: "Motion",
    property: "opacity",
    tokens: ["--duration-standard", "--ease-entrance"],
    rationale: "Motion fades the offer in.",
  },
  {
    id: "sheet",
    name: "Sheet",
    library: "GSAP",
    property: "translateY",
    tokens: ["--duration-transition", "--ease-entrance"],
    rationale: "GSAP moves the panel up by its own height.",
  },
  {
    id: "detail",
    name: "Offer to detail",
    library: "GSAP",
    property: "translateX",
    tokens: ["--duration-transition", "--ease-entrance", "--motion-distance-xl"],
    rationale: "GSAP moves the detail in. The card stays.",
  },
] as const;

type StudyId = (typeof studies)[number]["id"];

function bringStageIntoView(stage: HTMLElement) {
  const parent = scrollParent(stage);
  const rect = stage.getBoundingClientRect();
  if (!parent) {
    if (rect.top < 0 || rect.bottom > window.innerHeight) stage.scrollIntoView({ block: "nearest", behavior: "auto" });
    return;
  }
  const parentRect = parent.getBoundingClientRect();
  const pad = 16;
  if (rect.top < parentRect.top + pad) parent.scrollTop -= parentRect.top + pad - rect.top;
  else if (rect.bottom > parentRect.bottom - pad) parent.scrollTop += rect.bottom - (parentRect.bottom - pad);
}

function scrollParent(node: HTMLElement) {
  let current = node.parentElement;
  while (current) {
    const overflow = getComputedStyle(current).overflowY;
    if (overflow === "auto" || overflow === "scroll") return current;
    current = current.parentElement;
  }
  return null;
}

function afterPaint(run: () => void) {
  let second = 0;
  const first = window.requestAnimationFrame(() => {
    second = window.requestAnimationFrame(run);
  });
  return () => {
    window.cancelAnimationFrame(first);
    window.cancelAnimationFrame(second);
  };
}

export function MotionLab() {
  const osReduced = useReducedMotion();
  const [study, setStudy] = useState<StudyId>("redemption");
  const [runId, setRunId] = useState(1);
  const [resting, setResting] = useState(false);
  const [previewReduced, setPreviewReduced] = useState(false);
  const readoutRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = osReduced || previewReduced;
  const current = studies.find((item) => item.id === study) ?? studies[0];

  useLayoutEffect(() => {
    const node = readoutRef.current;
    if (!node) return;
    const tokens = readMotionTokens();
    node.textContent = current.tokens.map((name) => `${name} ${tokens.raw(name) || "missing"}`).join(" · ");
  }, [current, reduced]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (stage) bringStageIntoView(stage);
  }, [runId, study]);

  return (
    <div className="component-lab">
      <p className="type-body-small secondary component-note">
        Motion fades. GSAP moves.
      </p>
      <div className="filter-row" role="group" aria-label="Study">
        {studies.map((item) => (
          <button
            key={item.id}
            type="button"
            className={buttonClass(item.id === study ? "primary" : "secondary", "sm")}
            aria-pressed={item.id === study}
            onClick={() => {
              setStudy(item.id);
              setResting(false);
              setRunId((value) => value + 1);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <Button
          onClick={() => {
            setResting(false);
            setRunId((value) => value + 1);
          }}
        >
          Replay
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            setResting(true);
            setRunId((value) => value + 1);
          }}
        >
          Reset
        </Button>
        <button
          type="button"
          className={buttonClass(previewReduced ? "primary" : "secondary")}
          aria-pressed={previewReduced}
          onClick={() => {
            setPreviewReduced((value) => !value);
            setRunId((id) => id + 1);
          }}
        >
          Preview reduced motion
        </button>
      </div>
      <p className="type-caption secondary">
        {osReduced ? "The browser is asking for reduced motion." : "The browser is allowing motion."}{" "}
        {previewReduced ? "Reduced motion is on. This stays put." : ""}
      </p>
      <div className="component-stage motion-study" data-study={study} ref={stageRef}>
        {study === "redemption" ? <RedemptionStudy key={`${runId}-${resting}-${reduced}`} resting={resting} reduced={reduced} /> : null}
        {study === "favourite" ? <FavouriteStudy key={`${runId}-${resting}-${reduced}`} reduced={reduced} startSaved={!resting} /> : null}
        {study === "loading" ? <LoadingStudy key={`${runId}-${resting}-${reduced}`} resting={resting} reduced={reduced} /> : null}
        {study === "sheet" ? <SheetStudy key={`${runId}-${resting}-${reduced}`} resting={resting} reduced={reduced} /> : null}
        {study === "detail" ? <DetailStudy key={`${runId}-${resting}-${reduced}`} resting={resting} reduced={reduced} /> : null}
      </div>
      <dl className="platform-points">
        <div>
          <dt className="type-caption">Library</dt>
          <dd className="type-body-small">
            {current.library}, on {current.property}
          </dd>
        </div>
        <div>
          <dt className="type-caption">Tokens</dt>
          <dd ref={readoutRef} className="type-body-small mono">
            {current.tokens.join(" · ")}
          </dd>
        </div>
        <div>
          <dt className="type-caption">Why it moves</dt>
          <dd className="type-body-small">{current.rationale}</dd>
        </div>
      </dl>
    </div>
  );
}

function RedemptionStudy({ resting, reduced }: { resting: boolean; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const copy = specimenFor(useLab().locale).redemption.success;

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const tokens = readMotionTokens();
    const distance = reduced ? 0 : tokens.px("--motion-distance-lg");
    const duration = reduced || resting ? 0 : tokens.seconds("--duration-emphasis");
    const end = resting ? distance : 0;
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      gsap.set(node, { y: distance });
    });
    const cancelFrame = afterPaint(() => {
      if (cancelled) return;
      tween = gsap.to(node, { y: end, duration, ease: tokenEase("entrance", tokens.bezier("--ease-entrance")) });
    });
    return () => {
      cancelled = true;
      cancelFrame();
      tween?.kill();
      ctx.revert();
    };
  }, [reduced, resting]);

  return (
    <div ref={ref}>
      <RedemptionFeedback state="success" title={copy.title} body={copy.body} />
    </div>
  );
}

function FavouriteStudy({ reduced, startSaved }: { reduced: boolean; startSaved: boolean }) {
  const lab = useLab();
  const line = useRef<HTMLParagraphElement>(null);
  const [saved, setSaved] = useState(startSaved);
  const savedLabel = lab.locale === "ar" ? "محفوظ لهذه الزيارة. لم يُخزَّن شيء." : "Saved for this visit. Nothing was stored.";
  const saveLabel = lab.locale === "ar" ? "احفظ هذا المكان" : "Save this place";
  const savedButton = lab.locale === "ar" ? "محفوظ" : "Saved";

  useLayoutEffect(() => {
    const node = line.current;
    if (!node) return;
    const tokens = readMotionTokens();
    const duration = reduced ? 0 : tokens.seconds("--duration-feedback");
    let cancelled = false;
    let control: ReturnType<typeof animate> | undefined;
    const cancelFrame = afterPaint(() => {
      if (cancelled) return;
      control = animate(node, { opacity: saved ? 1 : 0 }, { duration, ease: tokens.bezier("--ease-standard") });
    });
    return () => {
      cancelled = true;
      cancelFrame();
      control?.stop();
    };
  }, [reduced, saved]);

  return (
    <div className="favourite-study">
      <button
        type="button"
        className={buttonClass(saved ? "primary" : "secondary")}
        aria-pressed={saved}
        onClick={() => {
          const next = !saved;
          setSaved(next);
          lab.announce(next ? savedLabel : lab.locale === "ar" ? "أُزيل." : "Removed.");
        }}
      >
        {saved ? savedButton : saveLabel}
      </button>
      <p ref={line} className="type-body-small favourite-line">
        {savedLabel}
      </p>
    </div>
  );
}

function LoadingStudy({ resting, reduced }: { resting: boolean; reduced: boolean }) {
  const copy = specimenFor(useLab().locale).offer;
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const tokens = readMotionTokens();
    const duration = reduced || resting ? 0 : tokens.seconds("--duration-standard");
    node.style.opacity = "0";
    if (resting) return;
    let cancelled = false;
    let control: ReturnType<typeof animate> | undefined;
    const cancelFrame = afterPaint(() => {
      if (cancelled) return;
      control = animate(node, { opacity: 1 }, { duration, ease: tokens.bezier("--ease-entrance") });
    });
    return () => {
      cancelled = true;
      cancelFrame();
      control?.stop();
    };
  }, [reduced, resting]);

  if (resting) {
    return <OfferCard {...copy} state="loading" />;
  }

  return (
    <div ref={ref} className="loading-study">
      <OfferCard {...copy} />
    </div>
  );
}

function SheetStudy({ resting, reduced }: { resting: boolean; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const copy = specimenFor(useLab().locale).decision;

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const tokens = readMotionTokens();
    const hidden = resting && !reduced;
    const duration = reduced || resting ? 0 : tokens.seconds("--duration-transition");
    const from = hidden || !reduced ? 100 : 0;
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      gsap.set(node, { yPercent: from });
    });
    const cancelFrame = afterPaint(() => {
      if (cancelled || hidden) return;
      tween = gsap.to(node, { yPercent: 0, duration, ease: tokenEase("entrance", tokens.bezier("--ease-entrance")) });
    });
    return () => {
      cancelled = true;
      cancelFrame();
      tween?.kill();
      ctx.revert();
    };
  }, [reduced, resting]);

  return (
    <div className="sheet-study">
      <div ref={ref} className="sheet-study-panel">
        <div className="sheet-handle" aria-hidden="true" />
        <h2 className="type-h4">{copy.title}</h2>
        <p className="type-body-small secondary">{copy.body}</p>
      </div>
    </div>
  );
}

function DetailStudy({ resting, reduced }: { resting: boolean; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const copy = specimenFor(useLab().locale).offer;
  const detail = useLab().locale === "ar" ? "البطاقة تبقى. هذه اللوحة تتحرك." : "The card stays. This panel moves in.";

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const tokens = readMotionTokens();
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    const from = reduced ? 0 : dir * tokens.px("--motion-distance-xl");
    const duration = reduced || resting ? 0 : tokens.seconds("--duration-transition");
    const end = resting ? from : 0;
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      gsap.set(node, { x: from });
    });
    const cancelFrame = afterPaint(() => {
      if (cancelled) return;
      tween = gsap.to(node, { x: end, duration, ease: tokenEase("entrance", tokens.bezier("--ease-entrance")) });
    });
    return () => {
      cancelled = true;
      cancelFrame();
      tween?.kill();
      ctx.revert();
    };
  }, [reduced, resting]);

  return (
    <div className="detail-study">
      <OfferCard {...copy} />
      <div ref={ref} className="detail-study-panel">
        <h2 className="type-h4">{copy.title}</h2>
        <p className="type-body-small secondary">{detail}</p>
      </div>
    </div>
  );
}
