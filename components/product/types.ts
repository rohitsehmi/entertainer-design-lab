export const offerCardStates = ["default", "hover", "focus", "pressed", "loading", "disabled", "redeemed", "membership-required"] as const;

export type OfferCardState = (typeof offerCardStates)[number];

export type OfferCardProps = {
  category: string;
  mediaLabel: string;
  title: string;
  place: string;
  distance: string;
  state?: OfferCardState;
  statusLabel?: string;
  loadingLabel?: string;
  onOpen?: () => void;
  href?: string;
  a11yLabel?: string;
};

export const membershipStates = ["default", "loading", "expired", "required"] as const;

export type MembershipState = (typeof membershipStates)[number];

export type MembershipCardProps = {
  name: string;
  amount: string;
  currency: string;
  savings: string;
  family: string;
  state?: MembershipState;
  statusLabel?: string;
  loadingLabel?: string;
};

export type FilterMode = "single" | "multiple";

export type FilterOption = {
  id: string;
  label: string;
};

export type FilterGroupProps = {
  label: string;
  options: FilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
  mode?: FilterMode;
  disabled?: boolean;
  force?: "hover" | "focus" | null;
};

export type DecisionStatus = "idle" | "loading" | "error";
export type DecisionPresentation = "dialog" | "sheet";
export type DecisionVariant = "brand" | "ios" | "android";

export type DecisionDialogProps = {
  open: boolean;
  presentation?: DecisionPresentation;
  variant?: DecisionVariant;
  status?: DecisionStatus;
  title: string;
  body: string;
  error: string;
  confirmLabel: string;
  cancelLabel: string;
  pendingLabel: string;
  onClose: () => void;
  onConfirm: () => void;
};

export const redemptionStates = ["success", "error", "pending", "offline"] as const;

export type RedemptionState = (typeof redemptionStates)[number];

export type RedemptionFeedbackProps = {
  state: RedemptionState;
  title: string;
  body: string;
};
