import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MembershipCard } from "./MembershipCard";
import { specimens } from "./specimens";
import { membershipStates } from "./types";

const membership = specimens.en.membership;

const meta = {
  title: "Marquee/Membership card",
  component: MembershipCard,
  args: {
    name: membership.name,
    amount: membership.amount,
    currency: membership.currency,
    savings: membership.savings,
    family: membership.family,
    state: "default",
  },
} satisfies Meta<typeof MembershipCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="story-grid">
      {membershipStates.map((state) => (
        <MembershipCard
          key={state}
          name={membership.name}
          amount={membership.amount}
          currency={membership.currency}
          savings={membership.savings}
          family={membership.family}
          state={state}
          loadingLabel={membership.loading}
          statusLabel={state === "expired" ? membership.expired : state === "required" ? membership.required : undefined}
        />
      ))}
    </div>
  ),
};
