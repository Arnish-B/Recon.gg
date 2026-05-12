"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { VlrMatch, getMatchStatus } from "@/types/vlr";
import { MatchCard } from "./match-card";

async function fetchMatches(): Promise<VlrMatch[]> {
  const res = await fetch("/api/matches");
  if (!res.ok) throw new Error("Failed to fetch matches");
  const json = await res.json();
  return json.data ?? [];
}

function SectionHeader({ title, count, accent }: { title: string; count: number; accent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-3 mb-3"
    >
      {accent && <span className="live-dot" />}
      <h2 className={`text-xs font-semibold uppercase tracking-widest ${accent ? "text-[#ff4655]" : "text-[#9899a8]"}`}>
        {title}
      </h2>
      <span className="text-xs text-[#9899a8] bg-[#1a1b24] rounded-full px-2 py-0.5">
        {count}
      </span>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-card rounded-lg px-4 py-3 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="w-8 h-8 rounded bg-[#22232f]" />
          <div className="h-3 bg-[#22232f] rounded w-24" />
        </div>
        <div className="w-20 flex justify-center">
          <div className="h-3 bg-[#22232f] rounded w-10" />
        </div>
        <div className="flex items-center gap-2 flex-1 justify-end">
          <div className="h-3 bg-[#22232f] rounded w-24" />
          <div className="w-8 h-8 rounded bg-[#22232f]" />
        </div>
      </div>
      <div className="mt-2 pl-10">
        <div className="h-2 bg-[#22232f] rounded w-40" />
      </div>
    </div>
  );
}

export function MatchesFeed({ initialMatches }: { initialMatches: VlrMatch[] }) {
  const { data: matches = initialMatches } = useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    initialData: initialMatches,
    refetchInterval: 30_000, // refetch every 30s for live scores
    staleTime: 20_000,
  });

  const live      = matches.filter((m) => getMatchStatus(m) === "live");
  const upcoming  = matches.filter((m) => getMatchStatus(m) === "upcoming");
  const completed = matches.filter((m) => getMatchStatus(m) === "completed");

  return (
    <div className="space-y-8">
      {/* Live */}
      {live.length > 0 && (
        <section>
          <SectionHeader title="Live Now" count={live.length} accent />
          <div className="space-y-2">
            {live.map((match, i) => (
              <MatchCard key={match.id} match={match} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section>
          <SectionHeader title="Upcoming" count={upcoming.length} />
          <div className="space-y-2">
            {upcoming.map((match, i) => (
              <MatchCard key={match.id} match={match} index={live.length + i} />
            ))}
          </div>
        </section>
      )}

      {/* Results */}
      {completed.length > 0 && (
        <section>
          <SectionHeader title="Results" count={completed.length} />
          <div className="space-y-2">
            {completed.map((match, i) => (
              <MatchCard key={match.id} match={match} index={live.length + upcoming.length + i} />
            ))}
          </div>
        </section>
      )}

      {matches.length === 0 && (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}
    </div>
  );
}
