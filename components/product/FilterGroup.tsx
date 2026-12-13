"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import type { FilterGroupProps } from "./types";

export function FilterGroup({ label, options, value, onChange, mode = "single", disabled = false, force = null }: FilterGroupProps) {
  const labelId = useId();
  const groupRef = useRef<HTMLDivElement>(null);
  const selected = new Set(value);

  function toggle(id: string) {
    if (disabled) return;
    if (mode === "single") {
      onChange([id]);
      return;
    }
    onChange(value.includes(id) ? value.filter((item) => item !== id) : [...value, id]);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled || mode !== "single" || options.length === 0) return;
    const dir = event.currentTarget.ownerDocument.documentElement.dir;
    const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
    const isForward = event.key === forward || event.key === "ArrowDown";
    const isBack = event.key === back || event.key === "ArrowUp";
    if (!isForward && !isBack && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const current = value[0] ?? options[0].id;
    const index = Math.max(0, options.findIndex((option) => option.id === current));
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (index + (isForward ? 1 : -1) + options.length) % options.length;
    const next = options[nextIndex];
    onChange([next.id]);
    groupRef.current?.querySelector<HTMLButtonElement>(`[data-option="${next.id}"]`)?.focus();
  }

  return (
    <div className="filter-group">
      <p id={labelId} className="type-caption">
        {label}
      </p>
      <div
        ref={groupRef}
        className="chip-row"
        role={mode === "single" ? "radiogroup" : "group"}
        aria-labelledby={labelId}
        aria-disabled={disabled || undefined}
        onKeyDown={onKeyDown}
      >
        {options.map((option, index) => {
          const isSelected = selected.has(option.id);
          const tabIndex = mode === "multiple" ? 0 : isSelected || (value.length === 0 && index === 0) ? 0 : -1;
          return (
            <button
              key={option.id}
              type="button"
              className="chip"
              data-option={option.id}
              data-force={force && index === 0 ? force : undefined}
              role={mode === "single" ? "radio" : undefined}
              aria-checked={mode === "single" ? isSelected : undefined}
              aria-pressed={mode === "multiple" ? isSelected : undefined}
              disabled={disabled}
              tabIndex={disabled ? -1 : tabIndex}
              onClick={() => toggle(option.id)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
