export default function DiscoverPage() {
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

      <div className="flex min-h-105 flex-col items-center justify-center rounded-3xl border border-dashed border-[#dcdad0] bg-[#f3f2ec] px-6 text-center">
        <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[#e9e8df] text-2xl">
          ✳
        </div>

        <h2 className="text-lg font-semibold">Your next connection awaits.</h2>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#85857c]">
          We're getting your discovery experience ready. Profiles will appear
          here.
        </p>
      </div>
    </section>
  );
}
