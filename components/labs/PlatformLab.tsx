"use client";

import { useState } from "react";
import { DecisionDialog } from "@/components/product/DecisionDialog";
import { specimenFor } from "@/components/product/specimens";
import type { DecisionStatus } from "@/components/product/types";
import { Button, buttonClass } from "@/components/ui/Button";
import { platformApproaches, platformContract, uikitSketch, type PlatformApproachId } from "@/data/platform/comparison";
import { useLab } from "@/lib/theme/lab-context";

const statuses = [
  { id: "idle", label: "Idle" },
  { id: "loading", label: "Loading" },
  { id: "error", label: "Error" },
] as const;

export function PlatformLab() {
  const lab = useLab();
  const copy = specimenFor(lab.locale).decision;
  const [approachId, setApproachId] = useState<PlatformApproachId>("ios");
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<DecisionStatus>("idle");
  const approach = platformApproaches.find((item) => item.id === approachId) ?? platformApproaches[0];

  function chooseApproach(id: PlatformApproachId) {
    setApproachId(id);
    setOpen(false);
    setStatus("idle");
  }

  return (
    <div className="component-lab">
      <div className="filter-row" role="group" aria-label="Approach">
        {platformApproaches.map((item) => (
          <button
            key={item.id}
            type="button"
            className={buttonClass(item.id === approach.id ? "primary" : "secondary", "sm")}
            aria-pressed={item.id === approach.id}
            onClick={() => chooseApproach(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="filter-row" role="group" aria-label="Decision state">
        {statuses.map((item) => (
          <button
            key={item.id}
            type="button"
            className={buttonClass(item.id === status ? "primary" : "ghost", "sm")}
            aria-pressed={item.id === status}
            onClick={() => setStatus(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="type-caption secondary component-frame-label">
        {approach.runs ? "This dialog runs." : "A drawing. Not a native build."}
      </p>

      <div className="component-stage" dir={lab.locale === "ar" ? "rtl" : "ltr"}>
        <p className="type-body-small secondary">
          {lab.locale === "ar"
            ? approach.runs
              ? "افتح القرار الذي يعمل في هذا المتصفح."
              : "افتح رسماً لنفس القرار."
            : approach.runs
              ? "Open the decision that runs in this browser."
              : "Open a drawing of the same decision."}
        </p>
        <Button
          onClick={() => {
            setOpen(true);
          }}
        >
          {lab.locale === "ar" ? "إظهار القرار" : "Show the decision"}
        </Button>
        <DecisionDialog
          open={open}
          presentation={approach.presentation}
          variant={approach.variant}
          status={status}
          title={copy.title}
          body={copy.body}
          error={copy.error}
          confirmLabel={copy.confirm}
          cancelLabel={copy.cancel}
          pendingLabel={copy.pending}
          onClose={() => {
            setOpen(false);
            setStatus("idle");
          }}
          onConfirm={() => setStatus("loading")}
        />
      </div>

      <dl className="platform-points">
        {approach.points.map((point) => (
          <div key={point.label}>
            <dt className="type-caption">{point.label}</dt>
            <dd className="type-body-small">{point.text}</dd>
          </div>
        ))}
      </dl>

      <section className="platform-contract">
        <h2 className="type-h3">One contract</h2>
        <p className="type-body-small secondary">Web runs. The other columns are the same role, uncompiled.</p>
        <div className="table-wrap">
          <table className="token-table">
            <caption className="sr-only">Shared decision contract across web and four uncompiled native sketches</caption>
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Web, running</th>
                <th scope="col">SwiftUI</th>
                <th scope="col">UIKit</th>
                <th scope="col">Compose</th>
                <th scope="col">React Native</th>
              </tr>
            </thead>
            <tbody>
              {platformContract.map((row) => (
                <tr key={row.role}>
                  <th scope="row">{row.role}</th>
                  <td>{row.web}</td>
                  <td>{row.swift}</td>
                  <td>{row.uikit}</td>
                  <td>{row.compose}</td>
                  <td>{row.native}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="platform-snippet">
        <h2 className="type-h4">{approach.snippetTitle}</h2>
        <p className="type-caption secondary">{approach.snippetLimit}</p>
        <div className="specimen-tools">
          <Button variant="secondary" size="sm" onClick={() => void lab.copyText(approach.snippet, approach.snippetTitle)}>
            Copy sketch
          </Button>
        </div>
        <pre className="specimen-json mono type-caption">{approach.snippet}</pre>
        {approach.id === "hybrid" ? (
          <>
            <h2 className="type-h4">UIKit sketch</h2>
            <p className="type-caption secondary">Uncompiled. Not run.</p>
            <pre className="specimen-json mono type-caption">{uikitSketch}</pre>
          </>
        ) : null}
      </section>
    </div>
  );
}
