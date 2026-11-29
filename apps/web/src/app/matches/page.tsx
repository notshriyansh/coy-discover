export default function MatchesPage() {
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

      <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec] px-6 text-center">
        <div className="mb-4 text-3xl text-[#aaa99e]">♡</div>

        <h2 className="font-semibold">Your matches will appear here.</h2>

        <p className="mt-2 max-w-sm text-sm text-[#85857c]">
          Only mutual connections are shown. Your incoming likes stay private.
        </p>
      </div>
    </section>
  );
}
