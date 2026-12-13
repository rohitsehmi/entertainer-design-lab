import { Text } from "./parts";
import type { RedemptionFeedbackProps } from "./types";

export function RedemptionFeedback({ state, title, body }: RedemptionFeedbackProps) {
  const live = state === "error" || state === "offline" ? "alert" : "status";
  return (
    <div className="redemption" data-state={state} role={live}>
      <Text size="caption" tone="primary" className="redemption-kicker">
        {title}
      </Text>
      <Text tone="primary">{body}</Text>
    </div>
  );
}
