'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type React from 'react';

/**
 * Hover-or-button reveal panel that meets WCAG 2.2 AA:
 * - 2.1.1 Keyboard: the panel can be opened with a real <button>, not only by mouse hover.
 * - 1.4.13 Content on Hover or Focus: it stays open while hovered and Escape dismisses it.
 * - 2.4.3 Focus Order: opening by button moves focus into the panel; closing returns it.
 * While closed, the panel is hidden from assistive tech and its links leave the tab order.
 */
export function useRevealPanel() {
  const [open, setOpen] = useState(false);
  const [openedByKeyboard, setOpenedByKeyboard] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && openedByKeyboard) closeRef.current?.focus();
  }, [open, openedByKeyboard]);

  const openWithButton = useCallback(() => {
    setOpenedByKeyboard(true);
    setOpen(true);
  }, []);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    setOpenedByKeyboard(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  const containerProps = {
    ref: containerRef,
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => {
      // Keep it open if the user opened it from the keyboard and focus is still inside
      if (!containerRef.current?.contains(document.activeElement)) close(false);
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        e.stopPropagation();
        close(true);
      }
    },
    onBlur: (e: React.FocusEvent) => {
      if (!containerRef.current?.contains(e.relatedTarget as Node | null)) close(false);
    },
  };

  const triggerProps = {
    ref: triggerRef,
    type: 'button' as const,
    'aria-expanded': open,
    'aria-controls': panelId,
    onClick: openWithButton,
  };

  const panelProps = {
    id: panelId,
    'aria-hidden': !open,
  };

  const closeProps = {
    ref: closeRef,
    type: 'button' as const,
    tabIndex: open ? 0 : -1,
    onClick: () => close(true),
  };

  /** tabIndex for links inside the panel, so hidden links are skipped by Tab */
  const panelTabIndex = open ? 0 : -1;

  return { open, containerProps, triggerProps, panelProps, closeProps, panelTabIndex };
}
