"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchMatches } from "@/lib/api";
import type { Match, Profile } from "@/lib/types";

function MatchDetailModal({
  profile,
  matchedAt,
  onClose,
}: {
  profile: Profile;
  matchedAt: string;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const locationSubtitle = [profile.city, profile.college]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-name"
        className="relative max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-3xl bg-[#fbfaf7] shadow-2xl sm:rounded-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile details"
          className="absolute right-3.5 top-3.5 z-10 flex size-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#deddd5]">
          <img
            src={profile.photoUrl}
            alt={profile.name}
            className="size-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <h2
              id="detail-name"
              className="text-2xl font-bold tracking-tight text-white drop-shadow-xs"
            >
              {profile.name}, {profile.age}
            </h2>
            {locationSubtitle && (
              <p className="mt-0.5 text-xs font-medium text-white/85 sm:text-sm">
                {locationSubtitle}
              </p>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#99988d]">
              About
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#24251f] sm:text-sm">
              {profile.bio}
            </p>
          </div>

          {profile.interests && profile.interests.length > 0 && (
            <div className="mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#99988d]">
                Interests
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#e2e0d6] bg-[#f0efe8] px-3 py-1 text-xs font-medium text-[#292c25]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-[#e9e7df] pt-3 text-center">
            <p className="text-[11px] text-[#96958b]">
              Connected{" "}
              {new Date(matchedAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMatches() {
      try {
        const response = await fetchMatches();

        if (!cancelled) {
          setMatches(response.matches);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load matches.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadMatches();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mx-auto max-w-4xl">
      <div className="mb-5 sm:mb-8">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#99988d] sm:text-xs">
          Mutual connections
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-[#24251f] sm:text-3xl md:text-4xl">
          Matches<span className="text-[#a6a597]">.</span>
        </h1>

        <p className="mt-1 text-xs text-[#85857c] sm:text-sm">
          When the interest is mutual, you&apos;ll find each other here.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[#e9e7df] bg-[#fbfaf7] p-2"
            >
              <div className="aspect-[4/5] animate-pulse rounded-xl bg-[#e9e8df]" />
              <div className="p-3">
                <div className="h-4 w-24 animate-pulse rounded-md bg-[#e9e8df]" />
                <div className="mt-2 h-3 w-16 animate-pulse rounded-md bg-[#e9e8df]" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="my-8 flex flex-col items-center justify-center rounded-3xl border border-red-200 bg-red-50/80 p-8 text-center"
        >
          <p className="text-sm font-medium text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-full bg-red-700 px-4 py-2 text-xs font-medium text-white transition hover:bg-red-800"
          >
            Try again
          </button>
        </div>
      ) : matches.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec]/80 px-6 py-12 text-center sm:min-h-80">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#eeede6] text-2xl text-[#aaa99e] sm:size-16 sm:text-3xl">
            <svg
              className="size-7 text-[#99988d]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>

          <h2 className="text-base font-semibold text-[#24251f] sm:text-lg">
            Your matches will appear here.
          </h2>

          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#85857c] sm:text-sm">
            Only mutual connections are shown. Your incoming likes stay private
            until you both connect.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#292c25] px-5 py-2.5 text-xs font-medium text-white shadow-xs transition hover:bg-[#3c4136] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
          >
            <span>Start discovering</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {matches.map((match) => (
            <article
              key={match.id}
              onClick={() => setSelectedMatch(match)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedMatch(match);
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#e9e7df] bg-[#fbfaf7] shadow-xs transition-all duration-150 active:scale-98 hover:border-[#dedcd2] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e8df]">
                <img
                  src={match.profile.photoUrl}
                  alt={match.profile.name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-103"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>

              <div className="p-3 sm:p-4">
                <h2 className="truncate text-xs font-semibold text-[#24251f] sm:text-sm">
                  {match.profile.name}, {match.profile.age}
                </h2>

                <p className="mt-0.5 truncate text-[11px] text-[#85857c] sm:text-xs">
                  {match.profile.city ?? match.profile.college ?? "Available"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedMatch && (
        <MatchDetailModal
          profile={selectedMatch.profile}
          matchedAt={selectedMatch.matchedAt}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </section>
  );
}
