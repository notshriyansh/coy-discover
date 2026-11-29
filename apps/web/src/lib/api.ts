import type {
  FeedResponse,
  MatchesResponse,
  SwipeDirection,
  SwipeResponse,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    throw new Error(body?.error ?? `API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function fetchFeed() {
  return apiRequest<FeedResponse>("/feed");
}

export function submitSwipe(targetUserId: string, direction: SwipeDirection) {
  return apiRequest<SwipeResponse>("/swipe", {
    method: "POST",
    body: JSON.stringify({ targetUserId, direction }),
  });
}

export function fetchMatches() {
  return apiRequest<MatchesResponse>("/matches");
}
