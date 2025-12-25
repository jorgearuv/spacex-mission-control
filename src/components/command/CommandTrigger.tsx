"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CommandTriggerProps {
  onClick: () => void;
  className?: string;
  variant?: "default" | "sidebar";
}

export function CommandTrigger({
  onClick,
  className,
  variant = "default",
}: CommandTriggerProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        "relative justify-start text-sm text-muted-foreground",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        variant === "default" && "h-9 w-full rounded-lg bg-muted/50",
        variant === "sidebar" &&
          "h-9 w-full rounded-lg bg-sidebar-accent/50 border-sidebar-border",
        className
      )}
      onClick={onClick}
    >
      <Search className="mr-2 h-4 w-4" />
      <span className="flex-1 text-left">Search missions...</span>
      <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
        <span className="text-xs">⌘</span>K
      </kbd>
    </Button>
  );
}
