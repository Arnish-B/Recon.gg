"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { VlrMatch, getMatchStatus } from "@/types/vlr";

function TeamLogo({ src, name }: { src: string; name: string }) {
  if (!src) {
    return (
      <div className="w-8 h-8 rounded bg-[#22232f] flex items-center justify-center text-xs font-bold text-[#9899a8] shrink-0">
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={name}
      width={32}
      height={32}
      className="w-8 h-8 object-contain shrink-0"
    />
  );
}

function StatusBadge({ status, timeUntil }: { status: string; timeUntil: string }) {
  if (status === "live") {
    return (
      <div className="flex items-center gap-1.5">
        <span className="live-dot" />
        <span className="text-[#ff4655] text-xs font-semibold uppercase tracking-wide">
          Live
        </span>
      </div>
    );
  }
  if (status === "upcoming") {
    return (
      <span className="text-[#9899a8] text-xs">
        {timeUntil}
      </span>
    );
  }
  return (
    <span className="text-[#9899a8] text-xs">Final</span>
  );
}

export function MatchCard({ match, index }: { match: VlrMatch; index: number }) {
  const status = getMatchStatus(match);
  const isLive = status === "live";
  const isCompleted = status === "completed";

  const team1Won =
    isCompleted && parseInt(match.score1) > parseInt(match.score2);
  const team2Won =
    isCompleted && parseInt(match.score2) > parseInt(match.score1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 28,
        delay: index * 0.04,
      }}
      className={`glass-card rounded-lg px-4 py-3 cursor-pointer group
        transition-colors duration-150
        ${isLive
          ? "border border-[#ff4655]/20 hover:border-[#ff4655]/40"
          : "hover:border-[#2a2b38] hover:bg-[#13141a]/80"
        }`}
    >
      <div className="flex items-center gap-3">

        {/* Team 1 */}
        <div className={`flex items-center gap-2 flex-1 min-w-0 ${team2Won ? "opacity-40" : ""}`}>
          <TeamLogo src={match.team1_logo} name={match.team1} />
          <span className={`text-sm font-medium truncate ${team1Won ? "text-[#e8e9f0]" : "text-[#9899a8]"} group-hover:text-[#e8e9f0] transition-colors`}>
            {match.team1}
          </span>
        </div>

        {/* Score / VS */}
        <div className="flex items-center gap-2 shrink-0 w-20 justify-center">
          {isCompleted || isLive ? (
            <div className="flex items-center gap-2">
              <span className={`text-base font-bold tabular-nums ${team1Won ? "text-[#e8e9f0]" : "text-[#9899a8]"}`}>
                {match.score1}
              </span>
              <span className="text-[#2a2b38] text-xs">—</span>
              <span className={`text-base font-bold tabular-nums ${team2Won ? "text-[#e8e9f0]" : "text-[#9899a8]"}`}>
                {match.score2}
              </span>
            </div>
          ) : (
            <span className="text-[#2a2b38] text-xs font-medium">vs</span>
          )}
        </div>

        {/* Team 2 */}
        <div className={`flex items-center gap-2 flex-1 min-w-0 justify-end ${team1Won ? "opacity-40" : ""}`}>
          <span className={`text-sm font-medium truncate text-right ${team2Won ? "text-[#e8e9f0]" : "text-[#9899a8]"} group-hover:text-[#e8e9f0] transition-colors`}>
            {match.team2}
          </span>
          <TeamLogo src={match.team2_logo} name={match.team2} />
        </div>

        {/* Right meta */}
        <div className="hidden sm:flex flex-col items-end gap-0.5 shrink-0 w-32">
          <StatusBadge status={status} timeUntil={match.time_until_match} />
          {match.round_info && (
            <span className="text-[#9899a8] text-xs">{match.round_info}</span>
          )}
        </div>
      </div>

      {/* Tournament name */}
      <div className="mt-2 pl-10">
        <span className="text-[#9899a8] text-xs truncate block">
          {match.tournament_name}
        </span>
      </div>
    </motion.div>
  );
}
