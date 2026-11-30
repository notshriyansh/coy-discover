"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchFeed, submitSwipe } from "@/lib/api";
import type { Profile, SwipeDirection } from "@/lib/types";

type MatchResult = NonNullable<
  Awaited<ReturnType<typeof submitSwipe>>["match"]
>;

export function useDiscover() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newMatch, setNewMatch] = useState<MatchResult | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadFeed() {
      try {
        const response = await fetchFeed();

        if (!cancelled) {
          setProfiles(response.profiles);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load profiles.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadFeed();

    return () => {
      cancelled = true;
    };
  }, []);

  const swipe = useCallback(
    async (direction: SwipeDirection): Promise<boolean> => {
      const profile = profiles[0];

      if (!profile || isSubmitting) {
        return false;
      }

      setIsSubmitting(true);
      setError(null);

      try {
        const response = await submitSwipe(profile.id, direction);

        setProfiles((current) =>
          current.filter((item) => item.id !== profile.id),
        );

        if (response.match) {
          setNewMatch(response.match);
        }

        return true;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to save your swipe.",
        );

        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [profiles, isSubmitting],
  );

  return {
    profiles,
    currentProfile: profiles[0] ?? null,
    loading,
    isSubmitting,
    error,
    newMatch,
    swipe,
    dismissMatch: () => setNewMatch(null),
  };
}
