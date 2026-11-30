"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useTransform,
} from "motion/react";

import { ProfileCard } from "./profile-card";
import { useDiscover } from "@/hooks/use-discover";
import type { SwipeDirection } from "@/lib/types";

function PassIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      className={className}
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
  );
}

function LikeIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
    </svg>
  );
}

export function DiscoverView() {
  const {
    currentProfile,
    loading,
    isSubmitting,
    error,
    newMatch,
    swipe,
    dismissMatch,
  } = useDiscover();

  const [exitDirection, setExitDirection] = useState<SwipeDirection | null>(
    null,
  );

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-15, 15]);

  const likeOpacity = useTransform(x, [20, 120], [0, 1]);
  const passOpacity = useTransform(x, [-120, -20], [1, 0]);

  const controls = useAnimationControls();

  // Handle escape key to dismiss match modal
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && newMatch) {
        dismissMatch();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [newMatch, dismissMatch]);

  async function handleSwipe(direction: SwipeDirection) {
    if (!currentProfile || isSubmitting || exitDirection) {
      return;
    }

    setExitDirection(direction);

    await controls.start({
      x: direction === "LIKE" ? 600 : -600,
      opacity: 0,
      transition: { duration: 0.22, ease: "easeOut" },
    });

    const succeeded = await swipe(direction);

    if (!succeeded) {
      await controls.start({
        x: 0,
        opacity: 1,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 25,
        },
      });

      x.set(0);
      setExitDirection(null);
      return;
    }

    x.set(0);
    controls.set({ opacity: 1 });
    setExitDirection(null);
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } },
  ) {
    if (isSubmitting || exitDirection) {
      return;
    }

    const swipeThreshold = 100;
    const velocityThreshold = 550;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      void handleSwipe("LIKE");
    } else if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      void handleSwipe("PASS");
    }
  }

  // Loading skeleton state
  if (loading) {
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center">
        <div className="mb-4 text-center sm:mb-6">
          <div className="mx-auto h-3 w-32 animate-pulse rounded-full bg-[#e9e8df]" />
          <div className="mx-auto mt-2 h-7 w-44 animate-pulse rounded-lg bg-[#e9e8df]" />
        </div>

        <div className="relative mx-auto aspect-[3/4] max-h-[min(54vh,470px)] w-full max-w-[390px] animate-pulse rounded-3xl bg-[#e9e8df] sm:rounded-4xl" />

        <div className="mx-auto mt-5 flex items-center gap-5 sm:gap-7">
          <div className="size-14 animate-pulse rounded-full bg-[#e9e8df] sm:size-16" />
          <div className="size-14 animate-pulse rounded-full bg-[#e9e8df] sm:size-16" />
        </div>

        <p className="mt-3 text-xs text-[#99988d]">
          Finding interesting people...
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto flex max-w-xl flex-col">
      <div className="mb-3 sm:mb-5 md:mb-6">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#99988d] sm:text-xs">
          Get to know someone
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-[#24251f] sm:text-3xl md:text-4xl">
          Discover<span className="text-[#a6a597]">.</span>
        </h1>

        <p className="mt-0.5 text-xs text-[#85857c] sm:text-sm">
          A few interesting people, just for you.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-center justify-between rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs text-red-700 shadow-xs sm:text-sm"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="ml-3 font-semibold underline underline-offset-2 hover:text-red-900"
          >
            Retry
          </button>
        </div>
      )}

      {currentProfile ? (
        <>
          <div className="relative w-full">
            <motion.div
              key={currentProfile.id}
              className="relative cursor-grab touch-pan-y active:cursor-grabbing select-none"
              style={{ x, rotate }}
              animate={controls}
              drag="x"
              dragMomentum={false}
              dragElastic={0.65}
              onDragEnd={handleDragEnd}
              whileDrag={{ scale: 1.01 }}
            >
              <motion.div
                style={{ opacity: likeOpacity }}
                className="pointer-events-none absolute left-4 top-4 z-20 rotate-[-12deg] rounded-xl border-3 border-[#3b7c59] bg-[#3b7c59]/20 px-3 py-1 text-xl font-bold tracking-widest text-[#3b7c59] backdrop-blur-xs sm:left-6 sm:top-6 sm:text-2xl"
              >
                LIKE
              </motion.div>

              <motion.div
                style={{ opacity: passOpacity }}
                className="pointer-events-none absolute right-4 top-4 z-20 rotate-[12deg] rounded-xl border-3 border-[#c27c70] bg-[#c27c70]/20 px-3 py-1 text-xl font-bold tracking-widest text-[#c27c70] backdrop-blur-xs sm:right-6 sm:top-6 sm:text-2xl"
              >
                PASS
              </motion.div>

              <ProfileCard profile={currentProfile} />
            </motion.div>
          </div>

          <div className="mx-auto mt-3.5 flex items-center gap-5 sm:mt-5 sm:gap-7">
            <button
              type="button"
              disabled={isSubmitting || !!exitDirection}
              onClick={() => void handleSwipe("PASS")}
              aria-label={`Pass on ${currentProfile.name}`}
              className="group flex size-14 items-center justify-center rounded-full border border-[#e6d9d5] bg-[#fbfaf7] text-[#c27c70] shadow-sm transition-all duration-150 active:scale-90 hover:bg-[#f7ece9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c27c70] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:size-16"
            >
              <PassIcon className="size-6 transition-transform duration-150 group-hover:scale-110 sm:size-7" />
            </button>

            <button
              type="button"
              disabled={isSubmitting || !!exitDirection}
              onClick={() => void handleSwipe("LIKE")}
              aria-label={`Like ${currentProfile.name}`}
              className="group flex size-14 items-center justify-center rounded-full bg-[#292c25] text-white shadow-md shadow-[#292c25]/20 transition-all duration-150 active:scale-90 hover:bg-[#3c4136] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:size-16"
            >
              <LikeIcon className="size-6 text-white transition-transform duration-150 group-hover:scale-110 sm:size-7" />
            </button>
          </div>

          <p className="mt-2 text-center text-[11px] font-medium text-[#a09f95] sm:mt-3 sm:text-xs">
            {isSubmitting
              ? "Saving your choice..."
              : "Drag right to like · Drag left to pass"}
          </p>
        </>
      ) : (
        <div className="flex min-h-[360px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec]/80 px-6 py-10 text-center sm:min-h-100">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#e9e8df] text-2xl text-[#85857c] sm:size-16 sm:text-3xl">
            <svg
              className="size-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
            </svg>
          </div>

          <h2 className="text-base font-semibold text-[#24251f] sm:text-lg">
            You&apos;ve seen everyone for now.
          </h2>

          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#85857c] sm:text-sm">
            There are no more profiles in your discovery feed. Check back soon
            for new connections.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-full border border-[#dedcd2] bg-[#fbfaf7] px-4 py-2 text-xs font-medium text-[#292c25] shadow-xs transition hover:bg-[#eeede6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
            >
              <span>Check again</span>
            </button>

            <Link
              href="/matches"
              className="inline-flex items-center gap-2 rounded-full bg-[#292c25] px-4 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-[#3c4136] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
            >
              <span>View matches</span>
            </Link>
          </div>
        </div>
      )}

      {newMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6">
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="match-title"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-sm rounded-3xl bg-[#fbfaf7] p-6 text-center shadow-2xl sm:rounded-4xl sm:p-7"
          >
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#eeede6] text-2xl text-[#292c25] sm:size-16 sm:text-3xl">
              <svg
                className="size-7 text-[#292c25]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
              </svg>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#99988d] sm:text-xs">
              It&apos;s mutual
            </p>

            <h2
              id="match-title"
              className="mt-1 text-2xl font-bold tracking-tight text-[#24251f] sm:text-3xl"
            >
              It&apos;s a match!
            </h2>

            <div className="mx-auto my-5 size-24 overflow-hidden rounded-full border-2 border-white bg-[#e9e8df] shadow-md sm:size-28">
              {newMatch.profile.photoUrl ? (
                <img
                  src={newMatch.profile.photoUrl}
                  alt={newMatch.profile.name}
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-[#dedcd2] text-2xl font-semibold text-[#292c25]">
                  {newMatch.profile.name.charAt(0)}
                </div>
              )}
            </div>

            <p className="text-base font-semibold text-[#24251f] sm:text-lg">
              You and {newMatch.profile.name} like each other.
            </p>

            <p className="mt-1 text-xs text-[#85857c] sm:text-sm">
              A connection worth exploring.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/matches"
                onClick={dismissMatch}
                className="w-full rounded-full bg-[#292c25] px-5 py-3 text-xs font-medium text-white shadow-xs transition hover:bg-[#3c4136] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25] sm:text-sm"
              >
                View in Matches
              </Link>

              <button
                type="button"
                onClick={dismissMatch}
                className="w-full rounded-full border border-[#dedcd2] bg-[#fbfaf7] px-5 py-2.5 text-xs font-medium text-[#292c25] transition hover:bg-[#eeede6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25] sm:text-sm"
              >
                Keep discovering
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
