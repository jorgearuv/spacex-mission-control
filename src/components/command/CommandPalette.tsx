"use client";

import { useCallback, useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Rocket,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Calendar,
} from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { useLaunches } from "@/hooks/useLaunches";
import { SEARCH_DEBOUNCE_MS } from "@/lib/constants";
import type { Launch, LaunchStatus } from "@/types/spacex";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFilterChange: (status: LaunchStatus) => void;
  onClearFilters: () => void;
  onNextPage?: () => void;
  onPrevPage?: () => void;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
  currentFilter: LaunchStatus;
  onSelectLaunch: (launch: Launch) => void;
}

const formatDate = (dateUtc: string) => {
  return new Date(dateUtc).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusIcon = (launch: Launch) => {
  if (launch.upcoming) return <Clock className="h-3 w-3 text-yellow-500" />;
  if (launch.success) return <CheckCircle className="h-3 w-3 text-green-500" />;
  return <XCircle className="h-3 w-3 text-red-500" />;
};

export function CommandPalette({
  open,
  onOpenChange,
  onFilterChange,
  onClearFilters,
  onNextPage,
  onPrevPage,
  hasNextPage,
  hasPrevPage,
  currentFilter,
  onSelectLaunch,
}: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);

  const { data: searchResults, isLoading: isSearching } = useLaunches({
    status: "all",
    search: debouncedSearch,
    page: 1,
    limit: 5,
  });

  const runCommand = useCallback(
    (command: () => void) => {
      onOpenChange(false);
      setSearch("");
      command();
    },
    [onOpenChange]
  );

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        setSearch("");
      }
      onOpenChange(isOpen);
    },
    [onOpenChange]
  );

  return (
    <CommandDialog open={open} onOpenChange={handleOpenChange}>
      <CommandInput
        placeholder="Search missions or type a command..."
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {debouncedSearch && (
          <>
            <CommandGroup
              heading={`Missions${searchResults?.docs.length ? ` (${searchResults.docs.length})` : ""}`}
            >
              {isSearching ? (
                <CommandItem disabled className="text-muted-foreground">
                  Searching...
                </CommandItem>
              ) : searchResults?.docs.length === 0 ? (
                <CommandItem disabled className="text-muted-foreground">
                  No missions found
                </CommandItem>
              ) : (
                searchResults?.docs.map((launch) => (
                  <CommandItem
                    key={launch.id}
                    value={`mission-${launch.name}`}
                    onSelect={() => {
                      handleOpenChange(false);
                      onSelectLaunch(launch);
                    }}
                  >
                    <Rocket className="mr-2 h-4 w-4" />
                    <span className="flex-1 truncate">{launch.name}</span>
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {formatDate(launch.date_utc)}
                      {getStatusIcon(launch)}
                    </span>
                  </CommandItem>
                ))
              )}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        <CommandGroup heading="Quick Filters">
          <CommandItem
            onSelect={() => runCommand(() => onFilterChange("all"))}
            className={currentFilter === "all" ? "bg-accent" : ""}
          >
            <Rocket className="mr-2 h-4 w-4" />
            <span>All Missions</span>
            <CommandShortcut>⌘1</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => onFilterChange("successful"))}
            className={currentFilter === "successful" ? "bg-accent" : ""}
          >
            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
            <span>Successful Missions</span>
            <CommandShortcut>⌘2</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => onFilterChange("failed"))}
            className={currentFilter === "failed" ? "bg-accent" : ""}
          >
            <XCircle className="mr-2 h-4 w-4 text-red-500" />
            <span>Failed Missions</span>
            <CommandShortcut>⌘3</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => onFilterChange("upcoming"))}
            className={currentFilter === "upcoming" ? "bg-accent" : ""}
          >
            <Clock className="mr-2 h-4 w-4 text-yellow-500" />
            <span>Upcoming Missions</span>
            <CommandShortcut>⌘4</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => runCommand(onClearFilters)}>
            <RotateCcw className="mr-2 h-4 w-4" />
            <span>Clear All Filters</span>
            <CommandShortcut>⌘0</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        {(hasNextPage || hasPrevPage) && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Navigation">
              {hasPrevPage && onPrevPage && (
                <CommandItem onSelect={() => runCommand(onPrevPage)}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  <span>Previous Page</span>
                  <CommandShortcut>⌘←</CommandShortcut>
                </CommandItem>
              )}
              {hasNextPage && onNextPage && (
                <CommandItem onSelect={() => runCommand(onNextPage)}>
                  <ChevronRight className="mr-2 h-4 w-4" />
                  <span>Next Page</span>
                  <CommandShortcut>⌘→</CommandShortcut>
                </CommandItem>
              )}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
