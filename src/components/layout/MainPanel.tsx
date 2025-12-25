"use client";

import { ScrollArea } from "@/components/ui/scroll-area";

interface MainPanelProps {
  children: React.ReactNode;
}

export function MainPanel({ children }: MainPanelProps) {
  return (
    <main className="flex-1 overflow-hidden">
      <ScrollArea className="h-full">
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </ScrollArea>
    </main>
  );
}
