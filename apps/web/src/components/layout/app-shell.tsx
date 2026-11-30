"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

function DiscoverIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      className={className}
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
  );
}

function MatchesIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      className={className}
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
  );
}

const navigation = [
  {
    label: "Discover",
    href: "/",
    icon: DiscoverIcon,
  },
  {
    label: "Matches",
    href: "/matches",
    icon: MatchesIcon,
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/" || pathname === "/home";
    }
    return pathname === href;
  }

  return (
    <div className="min-h-dvh bg-[#f7f6f2] text-[#24251f]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#e9e7df] bg-[#fbfaf7] px-7 py-8 md:flex">
        <Link
          href="/"
          className="group mb-12 flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
        >
          <div className="flex size-10 items-center justify-center rounded-2xl bg-[#292c25] text-lg font-semibold text-white transition-transform duration-200 group-hover:scale-105">
            c.
          </div>

          <div>
            <p className="text-xl font-semibold tracking-tight text-[#24251f]">
              coy
            </p>
            <p className="text-xs text-[#96958b]">A little closer.</p>
          </div>
        </Link>

        <nav aria-label="Sidebar Navigation" className="flex flex-col gap-2">
          {navigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25] ${
                  active
                    ? "bg-[#eeede6] font-semibold text-[#292c25] shadow-xs"
                    : "text-[#85857c] hover:bg-[#f1f0ea] hover:text-[#292c25]"
                }`}
              >
                <Icon
                  className={`size-5 ${active ? "text-[#292c25]" : "text-[#85857c]"}`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-[#e9e7df] bg-[#f0efe8]/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#99988d]">
            Mindful dating
          </p>
          <p className="mt-1 text-sm font-medium text-[#292c25]">
            Good connections take time.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#85857c]">
            Take a moment. Quality over quantity.
          </p>
        </div>
      </aside>

      <div className="min-h-dvh md:pl-64">
        <header className="sticky top-0 z-20 flex h-[calc(3.5rem+env(safe-area-inset-top,0px))] items-center justify-between border-b border-[#e9e7df] bg-[#fbfaf7]/90 px-4 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md transition-colors sm:px-6 md:hidden">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25]"
          >
            <span className="flex size-7.5 items-center justify-center rounded-xl bg-[#292c25] text-xs font-semibold text-white shadow-xs">
              c.
            </span>
            <span className="text-lg font-semibold tracking-tight text-[#24251f]">
              coy
            </span>
          </Link>

          <span className="text-xs font-medium text-[#96958b]">
            A little closer.
          </span>
        </header>

        <main className="mx-auto min-h-[calc(100dvh-3.5rem)] w-full max-w-6xl overflow-x-clip px-4 pb-24 pt-4 sm:px-6 sm:pt-6 md:min-h-dvh md:px-12 md:pb-12 md:pt-10">
          {children}
        </main>
      </div>

      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[#e9e7df] bg-[#fbfaf7]/90 px-4 pb-[max(env(safe-area-inset-bottom,0px),0.625rem)] pt-1.5 backdrop-blur-md md:hidden"
      >
        {navigation.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl py-1 text-xs font-medium transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292c25] ${
                active
                  ? "font-semibold text-[#292c25]"
                  : "text-[#a09f95] hover:text-[#292c25]"
              }`}
            >
              <div
                className={`flex size-8 items-center justify-center rounded-full transition-colors duration-150 ${
                  active ? "bg-[#eeede6]" : "bg-transparent"
                }`}
              >
                <Icon
                  className={`size-5 transition-transform duration-150 ${active ? "scale-105" : ""}`}
                />
              </div>
              <span className="text-[11px] leading-none tracking-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
