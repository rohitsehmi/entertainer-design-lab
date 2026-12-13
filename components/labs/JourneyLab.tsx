"use client";

import { useEffect, useRef, useState } from "react";
import { DecisionDialog } from "@/components/product/DecisionDialog";
import { FilterGroup } from "@/components/product/FilterGroup";
import { OfferCard } from "@/components/product/OfferCard";
import { RedemptionFeedback } from "@/components/product/RedemptionFeedback";
import type { DecisionStatus } from "@/components/product/types";
import { Button, buttonClass } from "@/components/ui/Button";
import { journeyCopy, journeySteps, sampleCountLabel, type JourneyStep } from "@/data/journeys/concept";
import { readMotionTokens } from "@/lib/motion/read-tokens";
import { useLab } from "@/lib/theme/lab-context";

export function JourneyLab() {
  const lab = useLab();
  const copy = journeyCopy(lab.locale);
  const [step, setStep] = useState<JourneyStep>("discover");
  const [filter, setFilter] = useState("all");
  const [placeId, setPlaceId] = useState<string>(copy.places[0].id);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<DecisionStatus>("idle");
  const [outcome, setOutcome] = useState<"success" | "error" | "offline">("success");
  const place = copy.places.find((item) => item.id === placeId) ?? copy.places[0];
  const visible = copy.places.filter((item) => filter === "all" || item.category === filter);
  const railCurrent = open ? "offer" : step;
  const railRef = useRef<HTMLOListElement>(null);
  const seenStep = useRef<JourneyStep | null>(null);

  useEffect(() => {
    if (seenStep.current === null || seenStep.current === step) {
      seenStep.current = step;
      return;
    }
    seenStep.current = step;
    railRef.current?.querySelector<HTMLElement>("[data-step-focus]")?.focus();
  }, [step]);

  useEffect(() => {
    if (!open || status !== "loading") return;
    const ms = readMotionTokens().seconds("--duration-standard") * 1000;
    const id = window.setTimeout(() => {
      setStatus("idle");
      setOpen(false);
      setOutcome("success");
      setStep("done");
    }, ms);
    return () => window.clearTimeout(id);
  }, [open, status]);

  function openPlace(id: string) {
    setPlaceId(id);
    setStep("merchant");
    setOpen(false);
    setStatus("idle");
    setOutcome("success");
  }

  return (
    <div className="journey-layout">
      <div className="journey-stage" id="journey-stage" data-product-theme="premium" dir={lab.locale === "ar" ? "rtl" : "ltr"}>
        <p className="type-caption secondary">{copy.chrome.caption}</p>
        <ol className="journey-rail" ref={railRef}>
          {journeySteps.map((item) => (
            <li
              key={item}
              className="type-caption"
              aria-current={item === railCurrent ? "step" : undefined}
              tabIndex={item === step ? -1 : undefined}
              data-step-focus={item === step ? "" : undefined}
            >
              {copy.chrome.rail[item]}
            </li>
          ))}
        </ol>

        {step === "discover" ? (
          <>
            <FilterGroup
              label={copy.chrome.filters}
              mode="single"
              value={[filter]}
              onChange={(next) => setFilter(next[0] ?? "all")}
              options={[
                { id: "all", label: copy.chrome.all },
                ...copy.places.map((item) => ({ id: item.category, label: item.categoryLabel })),
                { id: "empty", label: copy.chrome.empty },
              ]}
            />
            <p className="type-caption secondary" aria-live="polite">
              {sampleCountLabel(visible.length, lab.locale)}
            </p>
            {visible.length === 0 ? (
              <div className="journey-empty" role="status">
                <h2 className="type-h3">{copy.chrome.emptyTitle}</h2>
                <p className="type-body">{copy.chrome.emptyBody}</p>
              </div>
            ) : null}
            <div className="journey-offers">
              {visible.map((item) => (
                <OfferCard
                  key={item.id}
                  category={item.categoryLabel}
                  mediaLabel={copy.chrome.media}
                  title={item.name}
                  place={copy.chrome.place}
                  distance={item.distance}
                  href="#journey-stage"
                  onOpen={() => openPlace(item.id)}
                />
              ))}
            </div>
          </>
        ) : null}

        {step === "merchant" ? (
          <article className="journey-merchant">
            <Button
              variant="ghost"
              onClick={() => {
                setStep("discover");
                setOpen(false);
                setStatus("idle");
                setOutcome("success");
              }}
            >
              {copy.chrome.back}
            </Button>
            <div className="accent-rule" aria-hidden="true" />
            <p className="type-caption secondary">
              {place.categoryLabel}{" "}
              <span dir="ltr">{place.distance}</span>
            </p>
            <h2 className="type-h2">{place.name}</h2>
            <p className="type-body">{place.note}</p>
            <OfferCard
              category={place.categoryLabel}
              mediaLabel={copy.chrome.media}
              title={place.offer}
              place={place.name}
              distance={place.distance}
              href="#journey-stage"
              onOpen={() => {
                setStatus("idle");
                setOpen(true);
              }}
            />
            <DecisionDialog
              open={open}
              presentation="dialog"
              variant="brand"
              status={status}
              title={copy.chrome.dialogTitle}
              body={copy.chrome.dialogBody}
              error={copy.chrome.dialogError}
              confirmLabel={copy.chrome.confirm}
              cancelLabel={copy.chrome.cancel}
              pendingLabel={copy.chrome.pending}
              onClose={() => {
                setOpen(false);
                setStatus("idle");
              }}
              onConfirm={() => setStatus("loading")}
            />
          </article>
        ) : null}

        {step === "done" ? (
          <div className="journey-merchant">
            <div className="filter-row" role="group" aria-label={copy.chrome.outcome}>
              {(
                [
                  ["success", copy.chrome.success],
                  ["error", copy.chrome.failed],
                  ["offline", copy.chrome.offline],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={buttonClass(outcome === id ? "primary" : "ghost", "md")}
                  aria-pressed={outcome === id}
                  onClick={() => setOutcome(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <RedemptionFeedback
              state={outcome}
              title={outcome === "success" ? copy.chrome.successTitle : outcome === "error" ? copy.chrome.errorTitle : copy.chrome.offlineTitle}
              body={outcome === "success" ? copy.chrome.successBody : outcome === "error" ? copy.chrome.errorBody : copy.chrome.offlineBody}
            />
            <Button
              onClick={() => {
                setStep("discover");
                setStatus("idle");
                setOutcome("success");
              }}
            >
              {copy.chrome.again}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
