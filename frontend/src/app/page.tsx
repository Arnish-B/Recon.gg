import { getMatches } from "@/lib/vlr";
import { getMatchStatus } from "@/types/vlr";
import { Navbar } from "@/components/layout/navbar";
import { MatchesFeed } from "@/components/matches/matches-feed";

export const revalidate = 30;

export default async function HomePage() {
  const matches = await getMatches();
  const liveCount = matches.filter((m) => getMatchStatus(m) === "live").length;

  return (
    <div className="min-h-screen bg-[#0d0e13]">
      {/* Announcement bar */}
      <div className="w-full bg-[#ff4655]/10 border-b border-[#ff4655]/20 py-2 px-4 text-center">
        <p className="text-xs text-[#ff4655] font-medium tracking-wide">
          ✦ &nbsp; A better VALORANT esports experience — deeper stats, cleaner data &nbsp; ✦
        </p>
      </div>

      <Navbar liveCount={liveCount} />

      <main className="max-w-3xl mx-auto px-4 py-8">
        <MatchesFeed initialMatches={matches} />
      </main>
    </div>
  );
}
