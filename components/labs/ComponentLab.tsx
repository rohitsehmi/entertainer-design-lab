"use client";

import { useMemo, useState } from "react";
import { DecisionDialog } from "@/components/product/DecisionDialog";
import { FilterGroup } from "@/components/product/FilterGroup";
import { MembershipCard } from "@/components/product/MembershipCard";
import { OfferCard } from "@/components/product/OfferCard";
import { RedemptionFeedback } from "@/components/product/RedemptionFeedback";
import { specimenFor } from "@/components/product/specimens";
import type { DecisionPresentation, FilterMode, MembershipState, OfferCardState, RedemptionState } from "@/components/product/types";
import { Button, buttonClass } from "@/components/ui/Button";
import { plannedComponents } from "@/contracts/components";
import { buildComponentContract } from "@/contracts/document";
import { useLab } from "@/lib/theme/lab-context";

const stateLabels: Record<string, string> = {
  default: "Default",
  hover: "Hover",
  focus: "Focus",
  pressed: "Pressed",
  loading: "Loading",
  disabled: "Disabled",
  redeemed: "Redeemed",
  "membership-required": "Membership required",
  expired: "Expired",
  required: "Required",
  selected: "Selected",
  closed: "Closed",
  open: "Open",
  error: "Error",
  success: "Success",
  pending: "Waiting",
  offline: "Offline",
};

const notes: Record<(typeof plannedComponents)[number]["id"], string> = {
  "offer-card": "Layout from the homepage phone picture. The restaurant and the distance are samples.",
  "membership-card": "UAE 2027, 650 AED, save up to 11,050, from the homepage. This card does not take payment.",
  "filter-chip": "Dining, Activities, Wellness and Hotels, from the homepage.",
  "dialog-sheet": "A sample decision. The browser dialog runs. iOS and Android here are drawings.",
  "redemption-feedback": "Sample feedback. Nothing is sent.",
};

const frames = ["lab", "consumer", "premium", "partner"] as const;

export function ComponentLab() {
  const lab = useLab();
  const copy = specimenFor(lab.locale);
  const [componentId, setComponentId] = useState<(typeof plannedComponents)[number]["id"]>("offer-card");
  const [state, setState] = useState<string>("default");
  const [frame, setFrame] = useState<(typeof frames)[number]>("lab");
  const [filters, setFilters] = useState<string[]>(["dining"]);
  const [filterMode, setFilterMode] = useState<FilterMode>("single");
  const [presentation, setPresentation] = useState<DecisionPresentation>("dialog");
  const [longName, setLongName] = useState(false);

  const component = plannedComponents.find((item) => item.id === componentId) ?? plannedComponents[0];

  function chooseComponent(id: (typeof plannedComponents)[number]["id"]) {
    const next = plannedComponents.find((item) => item.id === id) ?? plannedComponents[0];
    setComponentId(next.id);
    setState(next.states[0]);
  }

  function chooseState(next: string) {
    setState(next);
    if (component.id === "filter-chip" && (next === "selected" || next === "default") && filters.length === 0) {
      setFilters(["dining"]);
    }
  }

  const payload = useMemo(() => {
    const shared = { component: component.id, state, frame, locale: lab.locale };
    if (component.id === "offer-card") {
      return {
        ...shared,
        props: {
          ...copy.offer,
          title: longName ? copy.offer.longTitle : copy.offer.title,
          place: longName ? copy.offer.longPlace : copy.offer.place,
          state,
        },
      };
    }
    if (component.id === "membership-card") {
      return { ...shared, props: { ...copy.membership, state } };
    }
    if (component.id === "filter-chip") {
      return { ...shared, props: { ...copy.filters, value: filters, mode: filterMode, disabled: state === "disabled" } };
    }
    if (component.id === "dialog-sheet") {
      return { ...shared, props: { ...copy.decision, presentation, open: state !== "closed", status: state } };
    }
    return { ...shared, props: { state, ...copy.redemption[state as RedemptionState] } };
  }, [component.id, copy, filterMode, filters, frame, lab.locale, longName, presentation, state]);

  const json = JSON.stringify(payload, null, 2);
  const usage = usageFor(component.id, state, presentation, filterMode);

  function downloadContract() {
    const blob = new Blob([JSON.stringify(buildComponentContract(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "entertainer-lab-components.json";
    link.click();
    URL.revokeObjectURL(url);
    lab.announce("Contract file downloaded");
  }

  return (
    <div className="component-lab">
      <div className="filter-row" role="group" aria-label="Component">
        {plannedComponents.map((item) => (
          <button
            key={item.id}
            type="button"
            className={buttonClass(item.id === component.id ? "primary" : "secondary", "sm")}
            aria-pressed={item.id === component.id}
            onClick={() => chooseComponent(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="filter-row" role="group" aria-label="State">
        {component.states.map((item) => (
          <button
            key={item}
            type="button"
            className={buttonClass(item === state ? "primary" : "ghost", "sm")}
            aria-pressed={item === state}
            onClick={() => chooseState(item)}
          >
            {stateLabels[item] ?? item}
          </button>
        ))}
      </div>

      <div className="filter-row" role="group" aria-label="Frame">
        {frames.map((item) => (
          <button
            key={item}
            type="button"
            className={buttonClass(item === frame ? "primary" : "ghost", "sm")}
            aria-pressed={item === frame}
            onClick={() => setFrame(item)}
          >
            {item === "lab" ? "Marquee" : item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
        {component.id === "offer-card" ? (
          <button
            type="button"
            className={buttonClass(longName ? "primary" : "ghost", "sm")}
            aria-pressed={longName}
            onClick={() => setLongName((current) => !current)}
          >
            Long name
          </button>
        ) : null}
        {component.id === "filter-chip" ? (
          <button
            type="button"
            className={buttonClass(filterMode === "multiple" ? "primary" : "ghost", "sm")}
            aria-pressed={filterMode === "multiple"}
            onClick={() => setFilterMode(filterMode === "single" ? "multiple" : "single")}
          >
            {filterMode === "single" ? "Single" : "Multiple"}
          </button>
        ) : null}
        {component.id === "dialog-sheet" ? (
          <button
            type="button"
            className={buttonClass(presentation === "sheet" ? "primary" : "ghost", "sm")}
            aria-pressed={presentation === "sheet"}
            onClick={() => setPresentation(presentation === "dialog" ? "sheet" : "dialog")}
          >
            {presentation === "dialog" ? "Dialog" : "Sheet"}
          </button>
        ) : null}
      </div>

      <p className="type-caption secondary component-frame-label">
        {frame === "lab" ? "Marquee." : `${frame[0].toUpperCase()}${frame.slice(1)}.`}
      </p>

      <div
        id="component-stage"
        className="component-stage"
        dir={lab.locale === "ar" ? "rtl" : "ltr"}
        data-product-theme={frame === "lab" ? undefined : frame}
      >
        {component.id === "offer-card" ? (
          <OfferCard
            category={copy.offer.category}
            mediaLabel={copy.offer.mediaLabel}
            title={longName ? copy.offer.longTitle : copy.offer.title}
            place={longName ? copy.offer.longPlace : copy.offer.place}
            distance={copy.offer.distance}
            state={state as OfferCardState}
            statusLabel={state === "redeemed" ? copy.offer.redeemed : state === "membership-required" ? copy.offer.membership : undefined}
            loadingLabel={copy.offer.loading}
            onOpen={() => lab.announce(lab.locale === "ar" ? "فُتح عرض تجريبي." : "Opened a sample offer.")}
          />
        ) : null}
        {component.id === "membership-card" ? (
          <MembershipCard
            name={copy.membership.name}
            amount={copy.membership.amount}
            currency={copy.membership.currency}
            savings={copy.membership.savings}
            family={copy.membership.family}
            state={state as MembershipState}
            statusLabel={state === "expired" ? copy.membership.expired : state === "required" ? copy.membership.required : undefined}
            loadingLabel={copy.membership.loading}
          />
        ) : null}
        {component.id === "filter-chip" ? (
          <FilterGroup
            label={copy.filters.label}
            options={[...copy.filters.options]}
            value={filters}
            onChange={setFilters}
            mode={filterMode}
            disabled={state === "disabled"}
            force={state === "hover" ? "hover" : state === "focus" ? "focus" : null}
          />
        ) : null}
        {component.id === "dialog-sheet" ? (
          <>
            <p className="type-body-small secondary">
              {lab.locale === "ar"
                ? state === "closed"
                  ? "القرار مغلق."
                  : "القرار مفتوح فوق الصفحة."
                : state === "closed"
                  ? "The decision is closed."
                  : "The decision is open over the page."}
            </p>
            <DecisionDialog
              open={state !== "closed"}
              presentation={presentation}
              status={state === "loading" ? "loading" : state === "error" ? "error" : "idle"}
              title={copy.decision.title}
              body={copy.decision.body}
              error={copy.decision.error}
              confirmLabel={copy.decision.confirm}
              cancelLabel={copy.decision.cancel}
              pendingLabel={copy.decision.pending}
              onClose={() => setState("closed")}
              onConfirm={() => setState("loading")}
            />
          </>
        ) : null}
        {component.id === "redemption-feedback" ? (
          <RedemptionFeedback
            state={state as RedemptionState}
            title={copy.redemption[state as RedemptionState].title}
            body={copy.redemption[state as RedemptionState].body}
          />
        ) : null}
      </div>

      <p className="type-body-small secondary component-note">{notes[component.id]}</p>
      <section className="component-spec" aria-label="Spec">
        <h2 className="type-h4">Spec</h2>
        <p className="type-body-small secondary">
          Parts, props, styles and variants.
        </p>
        <div>
          <h3 className="type-caption">01 Anatomy</h3>
          <ul className="spec-list type-body-small">
            {component.anatomy.map((item) => (
              <li key={item.name}>
                <span className="spec-name">{item.name}</span>
                <span className="secondary">
                  {item.kind}. {item.component}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="type-caption">02 Props</h3>
          <ul className="spec-list type-body-small">
            {component.props.map((item) => (
              <li key={item.name}>
                <span className="spec-name mono">{item.name}</span>
                <span className="secondary">
                  {item.type}
                  {item.required ? ", required" : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="type-caption">03 Styles</h3>
          <p className="type-body-small">{component.tokensNote}</p>
          <ul className="contract-list">
            {component.tokens.map((token) => (
              <li key={token} className="mono type-caption">
                {token}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="type-caption">04 Variants</h3>
          <ul className="contract-list">
            {component.states.map((item) => (
              <li key={item} className="type-body-small">
                {stateLabels[item] ?? item}
              </li>
            ))}
          </ul>
          <p className="type-body-small secondary">{component.stateNote}</p>
        </div>
        <div>
          <h3 className="type-caption">Native</h3>
          <p className="type-body-small">
            <span className="spec-name">iOS.</span> {component.native.ios}
          </p>
          <p className="type-body-small">
            <span className="spec-name">Android.</span> {component.native.android}
          </p>
        </div>
      </section>
      <section className="component-contract" aria-label="Contract">
        <h2 className="type-h4">Contract</h2>
        <p className="type-body-small secondary">
          The same fields, as JSON, checked against the Figma file.
        </p>
        <dl className="type-body-small">
          <div>
            <dt className="type-caption">Purpose</dt>
            <dd>{component.purpose}</dd>
          </div>
          <div>
            <dt className="type-caption">Parts</dt>
            <dd>
              <ul className="contract-list">
                {component.parts.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="type-caption">Keyboard</dt>
            <dd>{component.keyboard}</dd>
          </div>
          <div>
            <dt className="type-caption">Tokens</dt>
            <dd>
              <p>{component.tokensNote}</p>
              <ul className="contract-list">
                {component.tokens.map((token) => (
                  <li key={token} className="mono type-caption">
                    {token}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="type-caption">Motion</dt>
            <dd>{component.motion}</dd>
          </div>
          <div>
            <dt className="type-caption">Limit</dt>
            <dd>{component.limit}</dd>
          </div>
        </dl>
        <div className="specimen-tools">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const entry = buildComponentContract().components.find((item) => item.id === component.id);
              void lab.copyText(JSON.stringify(entry, null, 2), "contract");
            }}
          >
            Copy this contract
          </Button>
          <Button variant="secondary" size="sm" onClick={downloadContract}>
            Download the contract file
          </Button>
        </div>
      </section>

      <p className="type-caption secondary">Copy JSON is this example.</p>
      <div className="specimen-tools">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            void lab.copyText(json, "JSON");
          }}
        >
          Copy JSON
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            void lab.copyText(usage, "usage");
          }}
        >
          Copy usage
        </Button>
      </div>
      <pre className="specimen-json mono type-caption">{json}</pre>
    </div>
  );
}

function usageFor(id: string, state: string, presentation: DecisionPresentation, mode: FilterMode) {
  if (id === "offer-card") return `<OfferCard title="Two main courses" place="Sample restaurant" category="Dining" distance="1.2 km" state="${state}" />`;
  if (id === "membership-card") return `<MembershipCard name="UAE 2027" amount="650" currency="AED" savings="Save up to 11,050" state="${state}" />`;
  if (id === "filter-chip") return `<FilterGroup label="Category" mode="${mode}" value={["dining"]} onChange={setFilters} />`;
  if (id === "dialog-sheet") return `<DecisionDialog presentation="${presentation}" open={${state !== "closed"}} title="Redeem this offer?" onClose={close} onConfirm={confirm} />`;
  return `<RedemptionFeedback state="${state}" title="Redeemed" body="The illustrative offer is marked redeemed." />`;
}
