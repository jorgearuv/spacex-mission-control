export const SPACEX_API_BASE_URL = "https://api.spacexdata.com/v5";

export const LAUNCHES_PER_PAGE = 12;

export const STALE_TIME = 5 * 60 * 1000; // 5 minutes

export const SEARCH_DEBOUNCE_MS = 300;

export const STATUS_COLORS = {
  success: "bg-success text-success-foreground",
  failed: "bg-destructive text-white",
  upcoming: "bg-warning text-warning-foreground",
} as const;
