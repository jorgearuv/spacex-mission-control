import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  fetchLaunches,
  fetchLaunchById,
  fetchLaunchStats,
  fetchRocketById,
  fetchLaunchpadById,
} from "@/lib/api/spacex";
import { STALE_TIME } from "@/lib/constants";
import type { LaunchFilters } from "@/types/spacex";

export function useLaunches(filters: LaunchFilters) {
  return useQuery({
    queryKey: ["launches", filters],
    queryFn: () => fetchLaunches(filters),
    staleTime: STALE_TIME,
    placeholderData: keepPreviousData,
  });
}

export function useLaunchDetails(id: string | null) {
  return useQuery({
    queryKey: ["launch", id],
    queryFn: () => fetchLaunchById(id!),
    enabled: !!id,
    staleTime: STALE_TIME,
  });
}

export function useLaunchStats() {
  return useQuery({
    queryKey: ["launchStats"],
    queryFn: fetchLaunchStats,
    staleTime: STALE_TIME,
  });
}

export function useRocket(id: string | null) {
  return useQuery({
    queryKey: ["rocket", id],
    queryFn: () => fetchRocketById(id!),
    enabled: !!id,
    staleTime: STALE_TIME,
  });
}

export function useLaunchpad(id: string | null) {
  return useQuery({
    queryKey: ["launchpad", id],
    queryFn: () => fetchLaunchpadById(id!),
    enabled: !!id,
    staleTime: STALE_TIME,
  });
}
