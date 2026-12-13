import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@/components/ui/Button";
import { DecisionDialog } from "./DecisionDialog";
import { specimens } from "./specimens";

const decision = specimens.en.decision;

function DialogSample({
  presentation = "dialog",
  status = "idle",
}: {
  presentation?: "dialog" | "sheet";
  status?: "idle" | "loading" | "error";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the decision</Button>
      <DecisionDialog
        open={open}
        presentation={presentation}
        status={status}
        title={decision.title}
        body={decision.body}
        error={decision.error}
        confirmLabel={decision.confirm}
        cancelLabel={decision.cancel}
        pendingLabel={decision.pending}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

const meta = {
  title: "Marquee/Dialog",
  component: DecisionDialog,
  args: {
    open: false,
    title: decision.title,
    body: decision.body,
    error: decision.error,
    confirmLabel: decision.confirm,
    cancelLabel: decision.cancel,
    pendingLabel: decision.pending,
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
} satisfies Meta<typeof DecisionDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dialog: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DialogSample />,
};

export const Sheet: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DialogSample presentation="sheet" />,
};

export const Error: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DialogSample status="error" />,
};
