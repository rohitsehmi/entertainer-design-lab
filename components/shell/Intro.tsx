"use client";

import { useEffect, useState } from "react";

export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("marquee-introduced") === "1";
    if (reduce || seen) {
      // Known only in the browser. The first paint matches the server, then this hides the mark.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only skip after hydration
      setShow(false);
      return;
    }
    const id = window.setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("marquee-introduced", "1");
    }, 900);
    return () => window.clearTimeout(id);
  }, []);

  if (!show) return null;

  return (
    <div className="intro" aria-hidden="true">
      <p className="intro-mark">marquee.</p>
    </div>
  );
}
