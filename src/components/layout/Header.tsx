"use client";

import { Menu, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CommandTrigger } from "@/components/command";

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarOpen?: boolean;
  onCommandPaletteOpen?: () => void;
}

export function Header({ onMenuClick, isSidebarOpen, onCommandPaletteOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
        aria-label="Toggle navigation menu"
        aria-expanded={isSidebarOpen}
      >
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Rocket className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-semibold">SpaceX Mission Control</span>
      </div>
      {onCommandPaletteOpen && (
        <div className="ml-auto">
          <CommandTrigger onClick={onCommandPaletteOpen} className="w-auto px-3" />
        </div>
      )}
    </header>
  );
}
