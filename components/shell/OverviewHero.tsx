import { marqueeAsset } from "@/contracts/marquee";

export function OverviewHero() {
  return (
    <section className="hero">
      {/* Filed photograph. The image optimizer would rewrite it. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-photo" src={marqueeAsset.src} alt="" />
      <div className="hero-scrim" />
      <div className="hero-copy">
        <h1>Marquee</h1>
        <p>
          A design system for The ENTERTAINER, by Rohit Sehmi / Deesyn. The picture is Wild Wadi, from the public site.
        </p>
      </div>
    </section>
  );
}
