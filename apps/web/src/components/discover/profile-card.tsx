"use client";

import { useState } from "react";
import type { Profile } from "@/lib/types";

type ProfileCardProps = {
  profile: Profile;
};

export function ProfileCard({ profile }: ProfileCardProps) {
  const [imageError, setImageError] = useState(false);

  const locationSubtitle = [profile.city, profile.college]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="relative mx-auto aspect-[3/4] max-h-[min(54vh,470px)] w-full max-w-[390px] overflow-hidden rounded-3xl sm:rounded-4xl bg-[#deddd5] shadow-[0_16px_45px_rgba(40,40,30,0.14)] select-none">
      {imageError || !profile.photoUrl ? (
        <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#d4d1c5] to-[#c2bfae] text-center p-6">
          <div>
            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#292c25]/10 text-3xl font-semibold text-[#292c25]">
              {profile.name.charAt(0)}
            </div>
            <p className="mt-3 text-sm font-medium text-[#292c25]/80">
              {profile.name}
            </p>
          </div>
        </div>
      ) : (
        <img
          src={profile.photoUrl}
          alt={`${profile.name}, ${profile.age}`}
          onError={() => setImageError(true)}
          className="pointer-events-none absolute inset-0 size-full object-cover"
          loading="eager"
          decoding="async"
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 via-45% to-transparent"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 text-white sm:p-6.5">
        <div className="mb-2.5 flex items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-2xl font-bold tracking-tight text-white drop-shadow-xs sm:text-3xl">
              {profile.name}, {profile.age}
            </h2>

            {locationSubtitle && (
              <p className="mt-0.5 truncate text-xs font-medium text-white/85 sm:text-sm">
                {locationSubtitle}
              </p>
            )}
          </div>

          <span className="shrink-0 rounded-full border border-white/25 bg-black/25 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
            Available
          </span>
        </div>

        <p className="line-clamp-3 text-xs leading-relaxed text-white/90 drop-shadow-xs sm:text-sm">
          {profile.bio}
        </p>

        {profile.interests && profile.interests.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
            {profile.interests.slice(0, 5).map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md sm:text-xs"
              >
                {interest}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
