"use client";

import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Rocket as RocketIcon,
  X,
  ExternalLink,
  Calendar,
  MapPin,
  Youtube,
  FileText,
  BookOpen,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { formatDateTime, getLaunchStatus, getStatusLabel } from "@/lib/utils/formatters";
import { STATUS_COLORS } from "@/lib/constants";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { Launch } from "@/types/spacex";

interface LaunchDetailsProps {
  launch: Launch | null;
  isOpen: boolean;
  onClose: () => void;
}

interface PopulatedRocket {
  name: string;
  type?: string;
}

interface PopulatedLaunchpad {
  name: string;
  full_name: string;
  locality: string;
  region: string;
}

function LaunchDetailsContent({
  launch,
  onClose,
}: {
  launch: Launch;
  onClose: () => void;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const status = getLaunchStatus(launch.success, launch.upcoming);
  const statusLabel = getStatusLabel(launch.success, launch.upcoming);
  const patchUrl = launch.links.patch.large || launch.links.patch.small;

  const rocketData =
    typeof launch.rocket === "object" && launch.rocket !== null
      ? (launch.rocket as PopulatedRocket)
      : null;

  const launchpadData =
    typeof launch.launchpad === "object" && launch.launchpad !== null
      ? (launch.launchpad as PopulatedLaunchpad)
      : null;

  const youtubeId = launch.links.youtube_id;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const contentVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.1 } },
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      variants={prefersReducedMotion ? undefined : contentVariants}
      className="space-y-6"
    >
      <div className="flex items-start gap-4">
        <div className="relative h-24 w-24 flex-shrink-0 rounded-xl bg-muted flex items-center justify-center overflow-hidden">
          {patchUrl ? (
            <Image
              src={patchUrl}
              alt={`${launch.name} mission patch`}
              fill
              sizes="96px"
              className="object-contain p-2"
            />
          ) : (
            <RocketIcon className="h-12 w-12 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-foreground">{launch.name}</h2>
              <p className="text-sm text-muted-foreground">
                Flight #{launch.flight_number}
              </p>
            </div>
            <Badge
              variant="secondary"
              className={cn("text-xs font-medium flex-shrink-0", STATUS_COLORS[status])}
            >
              {statusLabel}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid gap-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4 flex-shrink-0" />
          <span>{formatDateTime(launch.date_utc)}</span>
        </div>
        {rocketData && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <RocketIcon className="h-4 w-4 flex-shrink-0" />
            <span>{rocketData.name}</span>
          </div>
        )}
        {launchpadData && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span>
              {launchpadData.name} - {launchpadData.locality}, {launchpadData.region}
            </span>
          </div>
        )}
      </div>

      <Separator />

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-foreground">Description</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {launch.details || "No description available for this mission."}
        </p>
      </div>

      {youtubeId && (
        <>
          <Separator />
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Youtube className="h-4 w-4 text-red-500" />
              Webcast
            </h3>
            <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={`${launch.name} launch webcast`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </>
      )}

      <Separator />

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">External Links</h3>
        <div className="flex flex-wrap gap-2">
          {launch.links.webcast && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={launch.links.webcast}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <Youtube className="h-4 w-4" />
                Watch
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          )}
          {launch.links.wikipedia && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={launch.links.wikipedia}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <BookOpen className="h-4 w-4" />
                Wikipedia
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          )}
          {launch.links.article && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={launch.links.article}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <FileText className="h-4 w-4" />
                Article
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          )}
        </div>
        {!launch.links.webcast && !launch.links.wikipedia && !launch.links.article && (
          <p className="text-sm text-muted-foreground">
            No external links available for this mission.
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function LaunchDetails({ launch, isOpen, onClose }: LaunchDetailsProps) {
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
          <VisuallyHidden>
            <SheetTitle>{launch?.name || "Launch Details"}</SheetTitle>
            <SheetDescription>
              Details and information about the selected SpaceX launch mission
            </SheetDescription>
          </VisuallyHidden>
          <ScrollArea className="h-full pr-4 -mr-4">
            {launch && <LaunchDetailsContent launch={launch} onClose={onClose} />}
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl p-0 gap-0"
        showCloseButton={false}
      >
        <VisuallyHidden>
          <DialogTitle>{launch?.name || "Launch Details"}</DialogTitle>
          <DialogDescription>
            Details and information about the selected SpaceX launch mission
          </DialogDescription>
        </VisuallyHidden>
        {launch && (
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={prefersReducedMotion ? undefined : modalVariants}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="flex items-center justify-end px-4 pt-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close details"
                tabIndex={-1}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <ScrollArea className="h-[calc(85vh-4rem)] px-6 pb-6">
              <LaunchDetailsContent launch={launch} onClose={onClose} />
            </ScrollArea>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
