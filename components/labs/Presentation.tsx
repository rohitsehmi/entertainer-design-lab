"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { presentationBeats } from "@/lib/presentation";
import { useLab } from "@/lib/theme/lab-context";

export function Presentation({ slides }: { slides: ReactNode[] }) {
  const lab = useLab();
  const [phase, setPhase] = useState<"title" | number>("title");
  const rootRef = useRef<HTMLDivElement>(null);
  const beat = typeof phase === "number" ? presentationBeats[phase] : null;
  const last = phase === presentationBeats.length - 1;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
      if (target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setPhase((current) => (current === "title" ? 0 : Math.min(presentationBeats.length - 1, current + 1)));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPhase((current) => (current === "title" || current === 0 ? "title" : current - 1));
      }
    }
    const root = rootRef.current;
    if (root) root.dataset.keys = "on";
    window.addEventListener("keydown", onKey);
    return () => {
      if (root) delete root.dataset.keys;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="present" ref={rootRef}>
      <div className="present-top">
        <p className="type-caption secondary">
          {lab.t.study}
          {" · "}
          {lab.t.subject}
        </p>
        {beat ? (
          <p className="type-caption secondary">
            {typeof phase === "number" ? phase + 1 : 1} of {presentationBeats.length}
            {" · "}
            {beat.title}
          </p>
        ) : null}
        <Link href="/" className={buttonClass("ghost", "sm")}>
          Close
        </Link>
      </div>
      <div className="present-stage">
        {typeof phase === "number" ? (
          <div className="lab-page">{slides[phase]}</div>
        ) : (
          <>
            <p className="type-caption secondary">{lab.t.study}</p>
            <h1 className="type-display" style={{ marginTop: "var(--space-16)" }}>
              {lab.t.subject}
            </h1>
            <p className="present-body type-body-large">
              Marquee is a design system I built from the public site and the screens I opened. It is not an official ENTERTAINER product.
            </p>
            <ol className="present-contents">
              {presentationBeats.map((item, index) => (
                <li key={item.id}>
                  <button type="button" className="present-contents-link" onClick={() => setPhase(index)}>
                    <span className="type-caption secondary">{item.index}</span>
                    <span className="type-body">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
      <div className="present-controls">
        <div className="present-track" aria-hidden="true">
          {presentationBeats.map((item, index) => {
            const state = phase === "title" ? "idle" : index < phase ? "done" : index === phase ? "current" : "idle";
            return <div key={item.id} className="present-segment" data-state={state} />;
          })}
        </div>
        <div className="control-row">
          <button
            type="button"
            className={buttonClass("ghost", "md")}
            disabled={phase === "title"}
            onClick={() => setPhase((current) => (current === "title" || current === 0 ? "title" : current - 1))}
          >
            Back
          </button>
          {last ? (
            <Link href="/" className={buttonClass("primary", "md")}>
              Close
            </Link>
          ) : (
            <button
              type="button"
              className={buttonClass("primary", "md")}
              onClick={() => setPhase((current) => (current === "title" ? 0 : current + 1))}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
