import type { ReactNode } from "react";

interface PillarCardProps {
  index: string;
  title: string;
  description: string;
  icon: ReactNode;
}

export function PillarCard({ index, title, description, icon }: PillarCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d111b]/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-amber-300/30 hover:bg-[#111624]/90">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-amber-300/90 transition-colors group-hover:border-amber-300/30 group-hover:text-amber-200">
            {icon}
          </div>
          <span className="font-mono text-xs tracking-widest text-zinc-500">
            {index}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-semibold tracking-tight text-zinc-100">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4">
        <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Planned milestone
        </span>
      </div>
    </article>
  );
}
