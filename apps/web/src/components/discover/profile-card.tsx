import type { Profile } from "@/lib/types";

type ProfileCardProps = {
  profile: Profile;
};

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className="relative mx-auto aspect-3/4 w-full max-w-97.5 overflow-hidden rounded-4xl bg-[#deddd5] shadow-[0_18px_55px_rgba(40,40,30,0.12)]">
      <img
        src={profile.photoUrl}
        alt={`${profile.name}'s profile`}
        className="absolute inset-0 size-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-black/10" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              {profile.name}, {profile.age}
            </h2>

            {(profile.city || profile.college) && (
              <p className="mt-1 text-sm text-white/80">
                {[profile.city, profile.college].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>

          <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
            Available
          </span>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-white/90">
          {profile.bio}
        </p>

        {profile.interests.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs backdrop-blur"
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
