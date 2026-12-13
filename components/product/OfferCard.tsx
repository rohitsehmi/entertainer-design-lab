import { Heading, Media, Status, Text } from "./parts";
import type { OfferCardProps } from "./types";

export function OfferCard({
  category,
  mediaLabel,
  title,
  place,
  distance,
  state = "default",
  statusLabel,
  loadingLabel = "Loading offer",
  onOpen,
  href = "#component-stage",
  a11yLabel,
}: OfferCardProps) {
  const actionable = state === "default" && Boolean(onOpen);
  const force = state === "hover" ? "hover" : state === "focus" ? "focus" : undefined;

  return (
    <article className="offer-card" data-state={state} data-force={force} aria-busy={state === "loading" || undefined} aria-disabled={state === "disabled" || undefined}>
      {state === "loading" ? (
        <div className="offer-skeleton" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      ) : actionable ? (
        <a
          className="offer-hit"
          href={href}
          onClick={(event) => {
            event.preventDefault();
            onOpen?.();
          }}
        >
          <OfferBody category={category} mediaLabel={mediaLabel} title={title} place={place} distance={distance} statusLabel={statusLabel} a11yLabel={a11yLabel} />
        </a>
      ) : (
        <OfferBody category={category} mediaLabel={mediaLabel} title={title} place={place} distance={distance} statusLabel={statusLabel} a11yLabel={a11yLabel} />
      )}
      {state === "loading" ? <span className="sr-only">{loadingLabel}</span> : null}
    </article>
  );
}

function OfferBody({
  category,
  mediaLabel,
  title,
  place,
  distance,
  statusLabel,
  a11yLabel,
}: {
  category: string;
  mediaLabel: string;
  title: string;
  place: string;
  distance: string;
  statusLabel?: string;
  a11yLabel?: string;
}) {
  return (
    <>
      <Media label={mediaLabel} a11yLabel={a11yLabel} />
      <div className="offer-body">
        <p className="offer-meta">
          <Text as="span" size="caption">
            {category}
          </Text>
          <Text as="span" size="caption" className="offer-distance" dir="ltr">
            {distance}
          </Text>
        </p>
        <Heading>{title}</Heading>
        <Text size="small">{place}</Text>
        {statusLabel ? <Status>{statusLabel}</Status> : null}
      </div>
    </>
  );
}
