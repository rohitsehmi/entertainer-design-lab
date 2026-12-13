import { Heading, Status, Text } from "./parts";
import type { MembershipCardProps } from "./types";

export function MembershipCard({
  name,
  amount,
  currency,
  savings,
  family,
  state = "default",
  statusLabel,
  loadingLabel = "Loading membership",
}: MembershipCardProps) {
  return (
    <article className="membership-card" data-state={state} aria-busy={state === "loading" || undefined}>
      {state === "loading" ? (
        <>
          <div className="offer-skeleton" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="sr-only">{loadingLabel}</span>
        </>
      ) : (
        <div className="membership-body">
          {statusLabel ? <Status>{statusLabel}</Status> : null}
          <Text size="caption">{name}</Text>
          <p className="membership-price" dir="ltr">
            <Heading size="price">{amount}</Heading>
            <Text as="span" size="caption" tone="primary">
              {currency}
            </Text>
          </p>
          <Text tone="primary">{savings}</Text>
          <Text size="small">{family}</Text>
        </div>
      )}
    </article>
  );
}
