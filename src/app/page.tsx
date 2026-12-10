import { PillarCard } from "@/components/pillar-card";

const PLANNED_PILLARS = [
  {
    index: "01",
    title: "Game Library",
    description:
      "Organize every title you own or plan to play across custom shelves—playing, completed, paused, and wishlist.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z"
        />
        <path strokeLinecap="round" d="M9 4v16M14 9h3M14 13h3" />
      </svg>
    ),
  },
  {
    index: "02",
    title: "Progress Tracking",
    description:
      "Log playthrough status, hours played, completion dates, and platform history without losing track of long campaigns.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6l4 2.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    ),
  },
  {
    index: "03",
    title: "Ratings & Reviews",
    description:
      "Record honest scores and written reflections right after the credits roll, curated into your personal archive.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m12 3.5 2.6 5.27 5.82.85-4.21 4.1.99 5.8L12 16.78l-5.2 2.74.99-5.8-4.21-4.1 5.82-.85L12 3.5Z"
        />
      </svg>
    ),
  },
  {
    index: "04",
    title: "Screenshot Archive",
    description:
      "Preserve favorite vistas, boss encounters, and photo-mode captures in a high-contrast gallery tied to each game.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m6.5 16 4-4 3 3 2.5-2.5 2 3.5"
        />
        <circle cx="9" cy="9.5" r="1.25" />
      </svg>
    ),
  },
  {
    index: "05",
    title: "Play Statistics",
    description:
      "Explore completion rates, genre tendencies, and yearly breakdowns built directly from your own play history.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 19V11M10.5 19V5M16 19v-8M21 19H3"
        />
      </svg>
    ),
  },
  {
    index: "06",
    title: "Friends & Activity",
    description:
      "Connect with friends, see what worlds they are exploring, and share recommendations in a focused social feed.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.5 19.5v-1.2a3.8 3.8 0 0 0-3.8-3.8H7.3a3.8 3.8 0 0 0-3.8 3.8v1.2M19.5 19.5v-1.2a3.6 3.6 0 0 0-2.7-3.48M13.5 5.5a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0Zm3.5.7a2.8 2.8 0 0 1 0 5.4"
        />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#07090f] text-zinc-100">
      {/* Subtle atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
      >
        <div className="absolute -top-48 left-1/2 h-[34rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.13),rgba(99,102,241,0.08)_45%,transparent_72%)] blur-3xl" />
        <div className="absolute bottom-0 right-[-10%] h-[26rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.07),transparent_70%)] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 border-b border-white/[0.07] bg-[#07090f]/75 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-300/30 bg-amber-400/10 font-mono text-sm font-semibold text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.18)]">
              R
            </span>
            <span className="text-base font-semibold tracking-tight text-white">
              Revlore
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              Foundation
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        {/* Hero */}
        <section className="max-w-3xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-400/[0.07] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.16em] text-amber-200/90">
            Personal Video Game Archive
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Every world you&apos;ve played,{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-100 to-zinc-400 bg-clip-text text-transparent">
              chronicled in one place.
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Revlore is a personal video game tracking and social platform.
            Maintain your game library, track progress, write reviews, archive
            screenshots, explore play statistics, and share the journey with
            friends.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0d111b]/90 px-4 py-3 text-sm text-zinc-300">
              <span className="font-mono text-xs uppercase tracking-wider text-amber-300">
                Status
              </span>
              <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
              <span>Project foundation initialized &amp; Supabase-ready</span>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="my-12 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent sm:my-16" />

        {/* Planned Platform Pillars */}
        <section aria-labelledby="roadmap-heading" className="space-y-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <h2
                id="roadmap-heading"
                className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
              >
                What we&apos;re building next
              </h2>
              <p className="max-w-xl text-sm text-zinc-400">
                Core features will be added step by step on top of this Next.js
                and Supabase foundation.
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              06 core modules
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {PLANNED_PILLARS.map((pillar) => (
              <PillarCard
                key={pillar.index}
                index={pillar.index}
                title={pillar.title}
                description={pillar.description}
                icon={pillar.icon}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] bg-[#07090f]/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-zinc-400">Revlore</p>
          <p className="font-mono text-[11px] tracking-wide text-zinc-500">
            Next.js App Router · TypeScript · Tailwind CSS · Supabase SSR
          </p>
        </div>
      </footer>
    </div>
  );
}
