"use client";

import { buttonClass } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="quiet-error">
      <p className="type-caption secondary">marquee.</p>
      <h1 className="type-h1">This page failed to render.</h1>
      <p className="measure type-body secondary">You can try it again. The detail below is a reference, not a diagnosis.</p>
      {error.digest ? <p className="mono type-caption">{error.digest}</p> : null}
      <button type="button" className={buttonClass("primary", "md")} onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
