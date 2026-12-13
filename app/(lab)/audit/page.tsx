import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shell/PageHeader";
import {
  androidFile,
  androidIntro,
  androidScreens,
  androidSummary,
  alsoSeen,
  boardOpenings,
  matchedNotes,
  iosFile,
  iosIntro,
  iosScreens,
  iosSummary,
  observationsBoard,
} from "@/data/evidence/app-screens";
import { evidenceRegister, observedWebsitePaints } from "@/data/evidence/register";
import { candidateJourney } from "@/data/journeys/candidate";
import { materialRequests } from "@/data/research/materials";

export const metadata: Metadata = { title: "Audit" };

export default function AuditPage() {
  return (
    <>
      <PageHeader
        title="Audit"
        dek="The public site, then the app screens that were opened."
      />

      <section className="section-block">
        <h2 className="type-h3">Android</h2>
        <p className="measure type-body" style={{ marginTop: "var(--space-12)" }}>
          {androidIntro} {androidSummary}
        </p>
        <p className="type-body-small secondary" style={{ marginTop: "var(--space-12)" }}>
          <a className="text-link" href={androidFile}>
            The screens, in Figma
          </a>
        </p>
        <ul className="evidence-list">
          {androidScreens.map((screen) => (
            <li key={screen.title}>
              <strong className="type-body">{screen.title}</strong>
              <span className="type-body-small secondary" style={{ display: "block" }}>
                {screen.note}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block">
        <h2 className="type-h3">iPhone</h2>
        <p className="measure type-body" style={{ marginTop: "var(--space-12)" }}>
          {iosIntro} {iosSummary}
        </p>
        <p className="type-body-small secondary" style={{ marginTop: "var(--space-12)" }}>
          <a className="text-link" href={iosFile}>
            The screens, in Figma
          </a>
        </p>
        <ul className="evidence-list">
          {iosScreens.map((screen) => (
            <li key={screen.title}>
              <strong className="type-body">{screen.title}</strong>
              <span className="type-body-small secondary" style={{ display: "block" }}>
                {screen.note}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block measure">
        <h2 className="type-h3">Openings</h2>
        <p className="type-body" style={{ marginTop: "var(--space-12)" }}>
          Your notes, matched to the screens that were opened.
        </p>
        <ul className="evidence-list">
          {matchedNotes.map((row) => (
            <li key={row.point}>
              <strong className="type-body">{row.point}</strong>
              <span className="type-body-small secondary" style={{ display: "block" }}>
                {row.match}
              </span>
            </li>
          ))}
        </ul>
        <h3 className="type-h4" style={{ marginTop: "var(--space-32)" }}>Also on those screens</h3>
        <ul className="evidence-list">
          {alsoSeen.map((line) => (
            <li key={line} className="type-body-small">{line}</li>
          ))}
        </ul>
        <h3 className="type-h4" style={{ marginTop: "var(--space-32)" }}>The five rows</h3>
        <p className="type-body-small secondary" style={{ marginTop: "var(--space-8)" }}>
          The board has the screens beside five colour-coded notes: what you like, what you dislike, what you would improve, why it might matter commercially, and what you would validate. A table under the screens copies six hypotheses. They are not proven. Where a line disagrees with a screen, the screen wins.
        </p>
        <ul className="evidence-list">
          {boardOpenings.map((row) => (
            <li key={row.name}>
              <strong className="type-body">{row.name}</strong>
              <span className="type-body-small secondary" style={{ display: "block" }}>
                {row.hypothesis}
              </span>
            </li>
          ))}
        </ul>
        <p className="type-body-small secondary" style={{ marginTop: "var(--space-12)" }}>
          <a className="text-link" href={observationsBoard}>
            The board
          </a>
        </p>
      </section>

      <div className="observed-assets">
        <figure className="observed-asset">
          <div className="observed-plate">
            <Image
              src="/assets/observed/entertainer-logo.png"
              width={375}
              height={108}
              alt="the ENTERTAINER"
              unoptimized
            />
          </div>
          <figcaption className="type-body-small secondary">
            Homepage wordmark. Orange #FFA400. Blue #0866FF.
          </figcaption>
        </figure>
        <figure className="observed-asset">
          <Image
            className="observed-phone"
            src="/assets/observed/entertainer-app-uae.png"
            width={882}
            height={1071}
            alt="A picture of the ENTERTAINER app, published on the UAE homepage"
            unoptimized
          />
          <figcaption className="type-body-small secondary">
            Homepage picture of the app. Not a phone screenshot.
          </figcaption>
        </figure>
      </div>

      <section className="section-block">
        <h2 className="type-h3">Register</h2>
        <p className="measure type-body secondary" style={{ marginTop: "var(--space-12)" }}>
          {evidenceRegister.length} records from the public site.
        </p>
        <div>
          {evidenceRegister.map((record) => (
            <article key={record.id} className="audit-record">
              <p className="type-caption secondary">
                <span className="mono">{record.status}</span>
                {" · "}
                {record.confidence} confidence
                {" · "}
                {record.sourceDate}
              </p>
              <h3 className="type-h4">{record.title}</h3>
              <p className="type-body" style={{ marginTop: "var(--space-12)" }}>
                {record.observation}
              </p>
              {record.id === "web-visual" ? (
                <div className="audit-paints">
                  {observedWebsitePaints.map((paint) => (
                    <div key={paint.id} className="audit-paint">
                      <span className="audit-chip" style={{ background: paint.value }} />
                      <span>
                        <span className="type-body-small">{paint.name}</span>
                        <span className="mono type-caption secondary" style={{ display: "block" }}>
                          {paint.value}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
              <p className="type-body-small secondary" style={{ marginTop: "var(--space-12)" }}>
                {record.limit}{" "}
                <a className="text-link" href={record.source}>
                  {record.source}
                </a>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="type-h3">Screens the brief asked for</h2>
        <p className="measure type-body secondary" style={{ marginTop: "var(--space-12)" }}>
          What was opened in the app, and what was not.
        </p>
        <ul className="rule-list">
          {materialRequests.map((item) => (
            <li key={item.id}>
              <span className="type-body">{item.area}</span>
              <span className="type-caption secondary" style={{ display: "block" }}>
                {item.priority === "journey" ? "Primary journey" : "Supporting"} · {item.state}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block measure">
        <h2 className="type-h3">Candidate journey</h2>
        <p className="type-body" style={{ marginTop: "var(--space-12)" }}>
          {candidateJourney.steps.join(", ")}
        </p>
        <p className="type-body-small secondary" style={{ marginTop: "var(--space-12)" }}>
          {candidateJourney.note} Source: {candidateJourney.source}, {candidateJourney.sourceDate}. Status: {candidateJourney.status}.
        </p>
      </section>

      <section className="section-block measure">
        <h2 className="type-h3">Limits already set</h2>
        <ul className="rule-list">
          <li>A public store screenshot, once supplied, shows a surface. It does not prove runtime behaviour.</li>
          <li>The homepage is a marketing site. A counter, a price and an FAQ answer are what that page said on the day it was read.</li>
          <li>Android was opened on a Pixel 8 emulator, version 10.12.2, signed out. Sign-in was refused. Native parity is not claimed.</li>
          <li>iOS was opened on a physical iPhone, version 10.12.2, signed in. Search, Account and a redeemed offer were not opened. Nothing was paid.</li>
        </ul>
      </section>
    </>
  );
}
