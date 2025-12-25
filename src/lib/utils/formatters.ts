export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((date.getTime() - now.getTime()) / 1000);
  const absSeconds = Math.abs(diffInSeconds);

  const isPast = diffInSeconds < 0;
  const suffix = isPast ? "ago" : "from now";

  if (absSeconds < 60) {
    return isPast ? "just now" : "in a moment";
  }

  const minutes = Math.floor(absSeconds / 60);
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ${suffix}`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ${suffix}`;
  }

  const days = Math.floor(hours / 24);
  if (days < 30) {
    return `${days} ${days === 1 ? "day" : "days"} ${suffix}`;
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ${suffix}`;
  }

  const years = Math.floor(months / 12);
  return `${years} ${years === 1 ? "year" : "years"} ${suffix}`;
}

export function getLaunchStatus(
  success: boolean | null,
  upcoming: boolean
): "success" | "failed" | "upcoming" {
  if (upcoming) return "upcoming";
  if (success === true) return "success";
  return "failed";
}

export function getStatusLabel(
  success: boolean | null,
  upcoming: boolean
): string {
  if (upcoming) return "Upcoming";
  if (success === true) return "Success";
  if (success === false) return "Failed";
  return "Unknown";
}
