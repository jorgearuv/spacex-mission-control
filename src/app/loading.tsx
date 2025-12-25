import { Rocket } from "lucide-react";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-4 border-muted animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Rocket className="h-8 w-8 text-primary animate-bounce" />
          </div>
        </div>
        <p className="text-muted-foreground animate-pulse">
          Loading Mission Control...
        </p>
      </div>
    </div>
  );
}
