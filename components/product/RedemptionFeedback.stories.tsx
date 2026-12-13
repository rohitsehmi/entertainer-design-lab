import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RedemptionFeedback } from "./RedemptionFeedback";
import { specimens } from "./specimens";
import { redemptionStates } from "./types";

const redemption = specimens.en.redemption;

const meta = {
  title: "Marquee/Redemption",
  component: RedemptionFeedback,
  args: {
    state: "success",
    title: redemption.success.title,
    body: redemption.success.body,
  },
} satisfies Meta<typeof RedemptionFeedback>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Success: Story = {};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="story-stack">
      {redemptionStates.map((state) => (
        <RedemptionFeedback key={state} state={state} title={redemption[state].title} body={redemption[state].body} />
      ))}
    </div>
  ),
};
