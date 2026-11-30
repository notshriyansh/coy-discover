"use client";

import { useState } from "react";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useTransform,
} from "motion/react";

import { ProfileCard } from "./profile-card";
import { useDiscover } from "@/hooks/use-discover";
import type { SwipeDirection } from "@/lib/types";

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

  async function handleSwipe(direction: SwipeDirection) {
    if (!currentProfile || isSubmitting || exitDirection) {
      return;
    }

    setExitDirection(direction);

    await controls.start({
      x: direction === "LIKE" ? 700 : -700,
      opacity: 0,
      transition: { duration: 0.25, ease: "easeOut" },
    });

    setExitDirection(direction);

    await controls.start({
      x: direction === "LIKE" ? 700 : -700,
      opacity: 0,
      transition: { duration: 0.25, ease: "easeOut" },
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

    const swipeThreshold = 110;
    const velocityThreshold = 650;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      void handleSwipe("LIKE");
    } else if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      void handleSwipe("PASS");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <p className="text-sm text-[#85857c]">Finding interesting people...</p>
      </div>
    );
  }

  return (
    <section className="mx-auto flex max-w-2xl flex-col">
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#99988d]">
          Get to know someone
        </p>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Discover<span className="text-[#a6a597]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[#85857c]">
          A few interesting people, just for you.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {currentProfile ? (
        <>
          <motion.div
            key={currentProfile.id}
            className="relative cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ x, rotate }}
            animate={controls}
            drag="x"
            dragMomentum={false}
            dragElastic={0.7}
            onDragEnd={handleDragEnd}
            whileDrag={{ scale: 1.02 }}
          >
            <motion.div
              style={{ opacity: likeOpacity }}
              className="pointer-events-none absolute left-5 top-5 z-20 rotate-12 rounded-lg border-4 border-[#4b8b69] px-4 py-2 text-2xl font-bold tracking-widest text-[#4b8b69]"
            >
              LIKE
            </motion.div>

            <motion.div
              style={{ opacity: passOpacity }}
              className="pointer-events-none absolute right-5 top-5 z-20 rotate-12 rounded-lg border-4 border-[#c27c70] px-4 py-2 text-2xl font-bold tracking-widest text-[#c27c70]"
            >
              PASS
            </motion.div>

            <ProfileCard profile={currentProfile} />
          </motion.div>

          <div className="mx-auto mt-7 flex items-center gap-6">
            <button
              type="button"
              disabled={isSubmitting || !!exitDirection}
              onClick={() => void handleSwipe("PASS")}
              aria-label="Pass on profile"
              className="flex size-16 items-center justify-center rounded-full border border-[#e6d9d5] bg-[#fbfaf7] text-3xl text-[#c27c70] shadow-sm transition hover:-translate-y-1 hover:bg-[#f7ece9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              ×
            </button>

            <button
              type="button"
              disabled={isSubmitting || !!exitDirection}
              onClick={() => void handleSwipe("LIKE")}
              aria-label="Like profile"
              className="flex size-16 items-center justify-center rounded-full bg-[#292c25] text-3xl text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#41463a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              ♡
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-[#a09f95]">
            {isSubmitting
              ? "Saving your choice..."
              : "Drag right to like · Drag left to pass"}
          </p>
        </>
      ) : (
        <div className="flex min-h-105 flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec] px-6 text-center">
          <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[#e9e8df] text-3xl text-[#85857c]">
            ✳
          </div>

          <h2 className="text-lg font-semibold">
            You've seen everyone for now.
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#85857c]">
            There are no more profiles in your discovery feed. Check back later.
          </p>
        </div>
      )}

      {newMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="match-title"
            className="w-full max-w-sm rounded-4xl bg-[#fbfaf7] p-7 text-center shadow-2xl"
          >
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-[#eeede6] text-3xl text-[#292c25]">
              ♡
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#99988d]">
              It's mutual
            </p>

            <h2
              id="match-title"
              className="mt-2 text-3xl font-semibold tracking-tight"
            >
              It's a match!
            </h2>

            <div className="mx-auto my-6 size-24 overflow-hidden rounded-full bg-[#e9e8df]">
              <img
                src={newMatch.profile.photoUrl}
                alt={newMatch.profile.name}
                className="size-full object-cover"
              />
            </div>

            <p className="text-lg font-semibold">
              You and {newMatch.profile.name} like each other.
            </p>

            <p className="mt-2 text-sm text-[#85857c]">
              A connection worth exploring.
            </p>

            <button
              type="button"
              onClick={dismissMatch}
              className="mt-7 w-full rounded-full bg-[#292c25] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#41463a]"
            >
              Keep discovering
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
