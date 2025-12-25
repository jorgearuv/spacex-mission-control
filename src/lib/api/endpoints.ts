import { SPACEX_API_BASE_URL } from "@/lib/constants";

export const endpoints = {
  launches: {
    all: `${SPACEX_API_BASE_URL}/launches`,
    one: (id: string) => `${SPACEX_API_BASE_URL}/launches/${id}`,
    query: `${SPACEX_API_BASE_URL}/launches/query`,
    latest: `${SPACEX_API_BASE_URL}/launches/latest`,
    next: `${SPACEX_API_BASE_URL}/launches/next`,
    upcoming: `${SPACEX_API_BASE_URL}/launches/upcoming`,
    past: `${SPACEX_API_BASE_URL}/launches/past`,
  },
  rockets: {
    all: `${SPACEX_API_BASE_URL}/rockets`,
    one: (id: string) => `${SPACEX_API_BASE_URL}/rockets/${id}`,
  },
  launchpads: {
    all: `${SPACEX_API_BASE_URL}/launchpads`,
    one: (id: string) => `${SPACEX_API_BASE_URL}/launchpads/${id}`,
  },
} as const;
