"use client";

import { Rocket, SearchX } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  isSearchResult?: boolean;
}

export function EmptyState({
  title = "No launches found",
  description = "There are no launches matching your criteria.",
  isSearchResult = false,
}: EmptyStateProps) {
  const Icon = isSearchResult ? SearchX : Rocket;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="rounded-full bg-muted p-4 mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="text-lg font-semibold text-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground text-center max-w-md">{description}</p>
    </div>
  );
}
