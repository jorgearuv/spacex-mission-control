"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MainPanel } from "@/components/layout/MainPanel";
import { LaunchList } from "@/components/launches/LaunchList";
import { LaunchDetails } from "@/components/launches/LaunchDetails";
import { Pagination } from "@/components/launches/Pagination";
import { ErrorState } from "@/components/shared/ErrorState";
import { EmptyState } from "@/components/shared/EmptyState";
import { LaunchListSkeleton } from "@/components/shared/LoadingSkeleton";
import { CommandPalette } from "@/components/command";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { useLaunches } from "@/hooks/useLaunches";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { LAUNCHES_PER_PAGE } from "@/lib/constants";
import type { Launch, LaunchFilters, LaunchStatus } from "@/types/spacex";

const initialFilters: LaunchFilters = {
  status: "all",
  page: 1,
  limit: LAUNCHES_PER_PAGE,
};

export function Dashboard() {
  const [filters, setFilters] = useState<LaunchFilters>(initialFilters);
  const [selectedLaunch, setSelectedLaunch] = useState<Launch | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useLaunches(filters);

  const handleFiltersChange = useCallback(
    (newFilters: Partial<LaunchFilters>) => {
      setFilters((prev) => ({ ...prev, ...newFilters }));
    },
    []
  );

  const handleSelectLaunch = useCallback((launch: Launch) => {
    setSelectedLaunch(launch);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedLaunch(null);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    handleFiltersChange({ page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [handleFiltersChange]);

  const handleFilterStatus = useCallback((status: LaunchStatus) => {
    handleFiltersChange({ status, page: 1 });
  }, [handleFiltersChange]);

  const handleClearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const handleNextPage = useCallback(() => {
    if (data?.hasNextPage) {
      handlePageChange(filters.page + 1);
    }
  }, [data?.hasNextPage, filters.page, handlePageChange]);

  const handlePrevPage = useCallback(() => {
    if (data?.hasPrevPage) {
      handlePageChange(filters.page - 1);
    }
  }, [data?.hasPrevPage, filters.page, handlePageChange]);

  useKeyboardShortcuts({
    onCommandPalette: () => setIsCommandPaletteOpen(true),
    onFilterAll: () => handleFilterStatus("all"),
    onFilterSuccess: () => handleFilterStatus("successful"),
    onFilterFailed: () => handleFilterStatus("failed"),
    onFilterUpcoming: () => handleFilterStatus("upcoming"),
    onClearFilters: handleClearFilters,
    onNextPage: handleNextPage,
    onPrevPage: handlePrevPage,
  });

  const sidebarComponent = (
    <Sidebar
      currentStatus={filters.status}
      onStatusChange={handleFilterStatus}
      onCommandPaletteOpen={() => setIsCommandPaletteOpen(true)}
    />
  );

  const renderContent = () => {
    if (isLoading) {
      return <LaunchListSkeleton />;
    }

    if (isError) {
      return (
        <ErrorState
          message={
            error instanceof Error
              ? error.message
              : "Failed to load launches. Please try again."
          }
          onRetry={() => refetch()}
        />
      );
    }

    if (!data || data.docs.length === 0) {
      return (
        <EmptyState
          isSearchResult={filters.status !== "all"}
          title={
            filters.status !== "all"
              ? `No ${filters.status} missions`
              : "No launches found"
          }
          description="Try adjusting your filters to see more results."
        />
      );
    }

    return (
      <>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {data.docs.length} of {data.totalDocs} launches
            {isFetching && !isLoading && (
              <span className="ml-2 text-primary">Updating...</span>
            )}
          </p>
        </div>
        <LaunchList launches={data.docs} onSelectLaunch={handleSelectLaunch} />
        {data.totalPages > 1 && (
          <Pagination
            currentPage={data.page}
            totalPages={data.totalPages}
            hasNextPage={data.hasNextPage}
            hasPrevPage={data.hasPrevPage}
            onPageChange={handlePageChange}
          />
        )}
      </>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      {!isMobile && !isTablet && (
        <div className="hidden lg:flex">{sidebarComponent}</div>
      )}

      {/* Mobile/Tablet Sidebar Sheet */}
      {(isMobile || isTablet) && (
        <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <SheetContent side="left" className="w-[280px] p-0">
            <VisuallyHidden>
              <SheetTitle>Navigation Menu</SheetTitle>
              <SheetDescription>
                Filter and search SpaceX launches
              </SheetDescription>
            </VisuallyHidden>
            {sidebarComponent}
          </SheetContent>
        </Sheet>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
          onCommandPaletteOpen={() => setIsCommandPaletteOpen(true)}
        />
        <MainPanel>
          <div className="mx-auto max-w-6xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                Mission Control
              </h1>
              <p className="text-muted-foreground mt-1">
                Explore SpaceX launch history and upcoming missions
              </p>
            </div>
            {renderContent()}
          </div>
        </MainPanel>
      </div>

      <AnimatePresence>
        <LaunchDetails
          launch={selectedLaunch}
          isOpen={!!selectedLaunch}
          onClose={handleCloseDetails}
        />
      </AnimatePresence>

      <CommandPalette
        open={isCommandPaletteOpen}
        onOpenChange={setIsCommandPaletteOpen}
        onFilterChange={handleFilterStatus}
        onClearFilters={handleClearFilters}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        hasNextPage={data?.hasNextPage}
        hasPrevPage={data?.hasPrevPage}
        currentFilter={filters.status}
        onSelectLaunch={handleSelectLaunch}
      />
    </div>
  );
}
