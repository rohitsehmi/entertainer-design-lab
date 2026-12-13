import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Marquee/Button",
  component: Button,
  args: { children: "Redeem" },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Not now" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" },
};

export const Small: Story = {
  args: { size: "sm", children: "Redeem" },
};

export const FullWidth: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 360 }}>
      <Button style={{ width: "100%" }}>Redeem</Button>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, children: "Redeem" },
};

export const Row: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="story-stack">
      <Button>Redeem</Button>
      <Button variant="secondary">Not now</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="sm">Redeem</Button>
      <div style={{ width: 360 }}>
        <Button style={{ width: "100%" }}>Redeem</Button>
      </div>
      <Button disabled>Redeem</Button>
    </div>
  ),
};
