"use client";

import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Check } from "lucide-react";

interface Option {
  label: string;
  value: string;
  subLabel?: string;
  /** A count shown as a chip at the right of the row (and on the closed button). */
  count?: number;
  /** Shown but not selectable (e.g. "Coming soon" branches). */
  disabled?: boolean;
}

interface CustomDropdownProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  /** Minimum width (px) of the open list, for options longer than the button is wide. It never runs off the screen. */
  listWidth?: number;
}

export function CustomDropdown({ options, value, onChange, placeholder = "Select...", className = "", listWidth }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [rect, setRect] = useState<{ top: number; left: number; width: number; openUp: boolean } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const selectedOption = options.find(o => o.value === value);

  useEffect(() => setMounted(true), []);

  // Popover list is rendered via a portal into <body> instead of inline, so it can never be
  // clipped by an ancestor's overflow-hidden or trapped under content in a different, higher
  // local stacking context (both bit us in practice — a fixed-position panel elsewhere on the
  // page painting over an inline-positioned list despite it having a higher z-index).
  const updatePosition = () => {
    const el = buttonRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const openUp = spaceBelow < 260 && r.top > spaceBelow;
    setRect({ top: openUp ? r.top : r.bottom, left: r.left, width: r.width, openUp });
  };

  useLayoutEffect(() => {
    if (!isOpen) return;
    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (containerRef.current?.contains(target)) return;
      if (listRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const listRef = useRef<HTMLUListElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen(!isOpen);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className={`w-full flex items-center justify-between px-4 py-3 border rounded-xl text-left outline-none transition-all duration-200 cursor-pointer ${
          isOpen
            ? "bg-[var(--surface)] border-violet-500/70 shadow-[0_0_0_4px_rgba(124,58,237,0.14),0_8px_24px_-12px_rgba(124,58,237,0.45)]"
            : "bg-[var(--surface-secondary)] border-[var(--border)] hover:border-violet-400/60 hover:bg-[var(--surface)] focus-visible:border-violet-500/70 focus-visible:shadow-[0_0_0_4px_rgba(124,58,237,0.14),0_8px_24px_-12px_rgba(124,58,237,0.45)]"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`block truncate ${!selectedOption ? "text-[var(--text-muted)]" : "text-[var(--text-primary)] font-medium"}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        {selectedOption?.count !== undefined && <span className="dd-count ml-2 shrink-0">{selectedOption.count}</span>}
        <ChevronDown className={`w-4 h-4 transition-all duration-200 ${isOpen ? "rotate-180 text-violet-500" : "text-[var(--text-secondary)]"}`} />
      </button>

      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && rect && (
            <motion.ul
              ref={listRef}
              // See isInsidePortalPopover in lib/utils.ts — lets an ancestor panel's own
              // outside-click handler recognize clicks in here as "still inside" even
              // though this list is portaled to document.body, not a DOM descendant of
              // that panel.
              data-portal-popover="true"
              initial={{ opacity: 0, y: rect.openUp ? 6 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: rect.openUp ? 6 : -6 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              style={{
                position: "fixed",
                top: rect.openUp ? undefined : rect.top + 8,
                bottom: rect.openUp ? window.innerHeight - rect.top + 8 : undefined,
                left: Math.max(8, Math.min(rect.left, window.innerWidth - Math.max(rect.width, Math.min(listWidth ?? 0, window.innerWidth - 16)) - 8)),
                width: Math.max(rect.width, Math.min(listWidth ?? 0, window.innerWidth - 16)),
              }}
              className="z-[400] bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl popover-surface max-h-60 overflow-auto custom-scrollbar focus:outline-none"
              role="listbox"
            >
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                    onClick={() => {
                      if (option.disabled) return;
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-2 transition-colors ${
                      option.disabled
                        ? "cursor-not-allowed opacity-45"
                        : isSelected ? "cursor-pointer bg-violet-500/10 text-violet-600 dark:text-violet-300" : "cursor-pointer text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"
                    }`}
                  >
                    <div className="flex flex-col min-w-0">
                      <span className={`block truncate ${isSelected ? "font-bold text-xs" : "font-medium text-xs text-[var(--text-primary)]"}`}>
                        {option.label}
                      </span>
                      {option.subLabel && (
                        <span className="block text-[10px] text-[var(--text-muted)] font-medium mt-0.5">
                          {option.subLabel}
                        </span>
                      )}
                    </div>
                    {option.count !== undefined && <span className={`dd-count ml-3 shrink-0 ${option.count === 0 ? "is-zero" : ""}`}>{option.count}</span>}
                    {isSelected && <Check className="w-4 h-4 text-violet-500 shrink-0 ml-2" />}
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
