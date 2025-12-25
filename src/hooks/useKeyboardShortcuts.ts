"use client";

import { useEffect, useCallback } from "react";

interface KeyboardShortcutsConfig {
  onCommandPalette: () => void;
  onFilterAll?: () => void;
  onFilterSuccess?: () => void;
  onFilterFailed?: () => void;
  onFilterUpcoming?: () => void;
  onClearFilters?: () => void;
  onNextPage?: () => void;
  onPrevPage?: () => void;
  enabled?: boolean;
}

export function useKeyboardShortcuts({
  onCommandPalette,
  onFilterAll,
  onFilterSuccess,
  onFilterFailed,
  onFilterUpcoming,
  onClearFilters,
  onNextPage,
  onPrevPage,
  enabled = true,
}: KeyboardShortcutsConfig) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled) return;

      // Check if user is typing in an input field
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      // Detect modifier key (⌘ on Mac, Ctrl on Windows/Linux)
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      // ⌘K - Open Command Palette (always works, even when typing)
      if (modifier && e.key === "k") {
        e.preventDefault();
        onCommandPalette();
        return;
      }

      // Don't handle other shortcuts if user is typing
      if (isTyping) return;

      // ⌘1 - All Missions
      if (modifier && e.key === "1") {
        e.preventDefault();
        onFilterAll?.();
        return;
      }

      // ⌘2 - Successful Missions
      if (modifier && e.key === "2") {
        e.preventDefault();
        onFilterSuccess?.();
        return;
      }

      // ⌘3 - Failed Missions
      if (modifier && e.key === "3") {
        e.preventDefault();
        onFilterFailed?.();
        return;
      }

      // ⌘4 - Upcoming Missions
      if (modifier && e.key === "4") {
        e.preventDefault();
        onFilterUpcoming?.();
        return;
      }

      // ⌘0 - Clear Filters
      if (modifier && e.key === "0") {
        e.preventDefault();
        onClearFilters?.();
        return;
      }

      // ⌘→ - Next Page
      if (modifier && e.key === "ArrowRight") {
        e.preventDefault();
        onNextPage?.();
        return;
      }

      // ⌘← - Previous Page
      if (modifier && e.key === "ArrowLeft") {
        e.preventDefault();
        onPrevPage?.();
        return;
      }
    },
    [
      enabled,
      onCommandPalette,
      onFilterAll,
      onFilterSuccess,
      onFilterFailed,
      onFilterUpcoming,
      onClearFilters,
      onNextPage,
      onPrevPage,
    ]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
