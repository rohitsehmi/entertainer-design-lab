"use client";

import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";
import type { DecisionDialogProps } from "./types";

export function DecisionDialog({
  open,
  presentation = "dialog",
  variant = "brand",
  status = "idle",
  title,
  body,
  error,
  confirmLabel,
  cancelLabel,
  pendingLabel,
  onClose,
  onConfirm,
}: DecisionDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const silentClose = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) {
      if (!returnFocus.current || !document.contains(returnFocus.current)) {
        returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      node.showModal();
    }
    if (!open && node.open) {
      silentClose.current = true;
      node.close();
      silentClose.current = false;
      restoreFocus();
    }
  }, [open]);

  useEffect(() => {
    const node = ref.current;
    return () => {
      if (!node?.open) return;
      silentClose.current = true;
      node.close();
    };
  }, []);

  function restoreFocus() {
    const target = returnFocus.current;
    returnFocus.current = null;
    if (target && document.contains(target)) target.focus();
  }

  function handleClose() {
    if (silentClose.current) return;
    onClose();
    restoreFocus();
  }

  return (
    <dialog
      ref={ref}
      className="decision-dialog"
      data-presentation={presentation}
      data-variant={variant}
      data-status={status}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      aria-busy={status === "loading" || undefined}
      onClose={handleClose}
    >
      {presentation === "sheet" ? <div className="sheet-handle" aria-hidden="true" /> : null}
      <h2 id={titleId} className="type-h4">
        {title}
      </h2>
      <p id={bodyId} className="type-body-small secondary">
        {body}
      </p>
      {status === "error" ? (
        <p className="decision-error type-body-small" role="alert">
          {error}
        </p>
      ) : null}
      <div className="decision-actions">
        {variant === "ios" ? (
          <>
            <Button variant="primary" onClick={onConfirm} disabled={status === "loading"}>
              {status === "loading" ? pendingLabel : confirmLabel}
            </Button>
            <div className="decision-split" aria-hidden="true" />
            <Button variant="secondary" onClick={onClose}>
              {cancelLabel}
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose}>
              {cancelLabel}
            </Button>
            <Button variant="primary" onClick={onConfirm} disabled={status === "loading"}>
              {status === "loading" ? pendingLabel : confirmLabel}
            </Button>
          </>
        )}
      </div>
    </dialog>
  );
}
