import { endpoints } from "./endpoints";
import type {
  Launch,
  LaunchFilters,
  LaunchQueryOptions,
  LaunchQueryResponse,
  LaunchStats,
  Rocket,
  Launchpad,
} from "@/types/spacex";

export class SpaceXApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = "SpaceXApiError";
  }
}

async function fetchWithError<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new SpaceXApiError(
      `API request failed: ${response.statusText}`,
      response.status,
      response.statusText
    );
  }

  return response.json() as Promise<T>;
}

function buildQueryFromFilters(filters: LaunchFilters): LaunchQueryOptions {
  const query: Record<string, unknown> = {};

  if (filters.status === "successful") {
    query.success = true;
    query.upcoming = false;
  } else if (filters.status === "failed") {
    query.success = false;
    query.upcoming = false;
  } else if (filters.status === "upcoming") {
    query.upcoming = true;
  }

  if (filters.search?.trim()) {
    query.name = {
      $regex: filters.search.trim(),
      $options: "i",
    };
  }

  return {
    query,
    options: {
      page: filters.page,
      limit: filters.limit,
      sort: { date_unix: "desc" },
      populate: [
        { path: "rocket", select: ["name", "type"] },
        { path: "launchpad", select: ["name", "full_name", "locality", "region"] },
      ],
    },
  };
}

export async function fetchLaunches(
  filters: LaunchFilters
): Promise<LaunchQueryResponse> {
  const queryOptions = buildQueryFromFilters(filters);

  return fetchWithError<LaunchQueryResponse>(endpoints.launches.query, {
    method: "POST",
    body: JSON.stringify(queryOptions),
  });
}

export async function fetchLaunchById(id: string): Promise<Launch> {
  return fetchWithError<Launch>(endpoints.launches.one(id));
}

export async function fetchAllLaunches(): Promise<Launch[]> {
  return fetchWithError<Launch[]>(endpoints.launches.all);
}

export async function fetchRocketById(id: string): Promise<Rocket> {
  return fetchWithError<Rocket>(endpoints.rockets.one(id));
}

export async function fetchLaunchpadById(id: string): Promise<Launchpad> {
  return fetchWithError<Launchpad>(endpoints.launchpads.one(id));
}

export async function fetchLaunchStats(): Promise<LaunchStats> {
  const launches = await fetchAllLaunches();

  const total = launches.length;
  const successful = launches.filter(
    (launch) => launch.success === true && !launch.upcoming
  ).length;
  const failed = launches.filter(
    (launch) => launch.success === false && !launch.upcoming
  ).length;
  const upcoming = launches.filter((launch) => launch.upcoming).length;
  const completedLaunches = successful + failed;
  const successRate =
    completedLaunches > 0
      ? Math.round((successful / completedLaunches) * 100)
      : 0;

  return {
    total,
    successful,
    failed,
    upcoming,
    successRate,
  };
}
