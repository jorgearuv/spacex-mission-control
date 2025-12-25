export interface LaunchLinks {
  patch: {
    small: string | null;
    large: string | null;
  };
  reddit: {
    campaign: string | null;
    launch: string | null;
    media: string | null;
    recovery: string | null;
  } | null;
  flickr: {
    small: string[];
    original: string[];
  };
  presskit: string | null;
  webcast: string | null;
  youtube_id: string | null;
  article: string | null;
  wikipedia: string | null;
}

export interface LaunchCore {
  core: string | null;
  flight: number | null;
  gridfins: boolean | null;
  legs: boolean | null;
  reused: boolean | null;
  landing_attempt: boolean | null;
  landing_success: boolean | null;
  landing_type: string | null;
  landpad: string | null;
}

export interface LaunchFailure {
  time: number;
  altitude: number | null;
  reason: string;
}

export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  date_unix: number;
  date_local: string;
  date_precision: "half" | "quarter" | "year" | "month" | "day" | "hour";
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  tdb: boolean;
  net: boolean;
  window: number | null;
  rocket: string;
  success: boolean | null;
  failures: LaunchFailure[];
  upcoming: boolean;
  details: string | null;
  fairings: {
    reused: boolean | null;
    recovery_attempt: boolean | null;
    recovered: boolean | null;
    ships: string[];
  } | null;
  crew: string[];
  ships: string[];
  capsules: string[];
  payloads: string[];
  launchpad: string;
  flight_number: number;
  links: LaunchLinks;
  auto_update: boolean;
  cores: LaunchCore[];
}

export interface Rocket {
  id: string;
  name: string;
  type: string;
  active: boolean;
  stages: number;
  boosters: number;
  cost_per_launch: number;
  success_rate_pct: number;
  first_flight: string;
  country: string;
  company: string;
  description: string;
  flickr_images: string[];
}

export interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  locality: string;
  region: string;
  timezone: string;
  latitude: number;
  longitude: number;
  launch_attempts: number;
  launch_successes: number;
  rockets: string[];
  launches: string[];
  status: "active" | "inactive" | "unknown" | "retired" | "lost" | "under construction";
}

export interface LaunchQueryOptions {
  query?: Record<string, unknown>;
  options?: {
    select?: string[];
    sort?: Record<string, "asc" | "desc" | 1 | -1>;
    offset?: number;
    page?: number;
    limit?: number;
    pagination?: boolean;
    populate?: string[] | Array<{ path: string; select?: string[] }>;
  };
}

export interface LaunchQueryResponse {
  docs: Launch[];
  totalDocs: number;
  limit: number;
  offset: number;
  page: number;
  totalPages: number;
  pagingCounter: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage: number | null;
  prevPage: number | null;
}

export type LaunchStatus = "all" | "successful" | "failed" | "upcoming";

export interface LaunchFilters {
  status: LaunchStatus;
  search?: string;
  page: number;
  limit: number;
}

export interface LaunchStats {
  total: number;
  successful: number;
  failed: number;
  upcoming: number;
  successRate: number;
}
