"use client";

import { useEffect, useState } from "react";
import { fetchMatches } from "@/lib/api";
import type { Match } from "@/lib/types";

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#99988d]">
          Mutual connections
        </p>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Matches<span className="text-[#a6a597]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[#85857c]">
          When the interest is mutual, you'll find each other here.
        </p>
      </div>

      {loading ? (
        <p className="py-16 text-center text-sm text-[#85857c]">
          Loading matches...
        </p>
      ) : error ? (
        <p role="alert" className="py-16 text-center text-sm text-red-600">
          {error}
        </p>
      ) : matches.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec] px-6 text-center">
          <div className="mb-4 text-3xl text-[#aaa99e]">♡</div>

          <h2 className="font-semibold">Your matches will appear here.</h2>

          <p className="mt-2 max-w-sm text-sm text-[#85857c]">
            Only mutual connections are shown. Your incoming likes stay private.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {matches.map((match) => (
            <article
              key={match.id}
              className="overflow-hidden rounded-2xl border border-[#e9e7df] bg-[#fbfaf7]"
            >
              <div className="aspect-4/5 overflow-hidden bg-[#e9e8df]">
                <img
                  src={match.profile.photoUrl}
                  alt={match.profile.name}
                  className="size-full object-cover"
                />
              </div>

              <div className="p-4">
                <h2 className="font-semibold">
                  {match.profile.name}, {match.profile.age}
                </h2>

                <p className="mt-1 text-xs text-[#85857c]">
                  {match.profile.city ?? match.profile.college ?? " "}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
