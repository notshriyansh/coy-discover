"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  {
    label: "Home",
    href: "/home",
    icon: "⌂",
  },
  {
    label: "Discover",
    href: "/",
    icon: "✳",
  },
  {
    label: "Matches",
    href: "/matches",
    icon: "♡",
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href;
  }

  return (
    <div className="min-h-dvh bg-[#f7f6f2] text-[#24251f]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#e9e7df] bg-[#fbfaf7] px-7 py-8 md:flex">
        <Link href="/" className="mb-14 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-[#292c25] text-xl text-white">
            c.
          </div>

          <div>
            <p className="text-xl font-semibold tracking-tight">coy</p>
            <p className="text-xs text-[#96958b]">A little closer.</p>
          </div>
        </Link>

        <nav className="flex flex-col gap-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-[#eeede6] text-[#292c25]"
                  : "text-[#85857c] hover:bg-[#f1f0ea] hover:text-[#292c25]"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-[#f0efe8] p-4">
          <p className="text-sm font-medium">Good connections take time.</p>
          <p className="mt-1 text-xs leading-relaxed text-[#85857c]">
            Take a moment. Find someone interesting.
          </p>
        </div>
      </aside>

      <div className="min-h-dvh md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#e9e7df] bg-[#fbfaf7]/95 px-5 backdrop-blur md:hidden">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-xl bg-[#292c25] text-sm text-white">
              c.
            </span>
            <span className="text-lg font-semibold tracking-tight">coy</span>
          </Link>

          <span className="text-xs text-[#96958b]">A little closer.</span>
        </header>

        <main className="mx-auto min-h-[calc(100dvh-4rem)] w-full max-w-6xl px-5 pb-28 pt-8 sm:px-8 md:min-h-dvh md:px-12 md:py-10">
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-[#e9e7df] bg-[#fbfaf7]/95 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur md:hidden">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 py-1 text-xs font-medium transition-colors ${
              isActive(item.href) ? "text-[#292c25]" : "text-[#a09f95]"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
