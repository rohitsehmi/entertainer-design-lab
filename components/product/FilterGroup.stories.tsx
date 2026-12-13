import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilterGroup } from "./FilterGroup";
import { specimens } from "./specimens";

const filters = specimens.en.filters;

function FilterSample({ mode, disabled }: { mode: "single" | "multiple"; disabled?: boolean }) {
  const [value, setValue] = useState(mode === "multiple" ? ["dining"] : ["all"]);
  return <FilterGroup label={filters.label} options={[...filters.options]} value={value} onChange={setValue} mode={mode} disabled={disabled} />;
}

const meta = {
  title: "Marquee/Filter",
  component: FilterGroup,
  args: {
    label: filters.label,
    options: [...filters.options],
    value: ["all"],
    onChange: () => undefined,
  },
} satisfies Meta<typeof FilterGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Single: Story = {
  parameters: { controls: { disable: true } },
  render: () => <FilterSample mode="single" />,
};

export const Multiple: Story = {
  parameters: { controls: { disable: true } },
  render: () => <FilterSample mode="multiple" />,
};

export const Disabled: Story = {
  parameters: { controls: { disable: true } },
  render: () => <FilterSample mode="single" disabled />,
};
