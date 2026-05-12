export interface VlrMatch {
  team1: string;
  team2: string;
  score1: string;
  score2: string;
  flag1: string;
  flag2: string;
  team1_logo: string;
  team2_logo: string;
  time_until_match: string; // "LIVE" | "in 2h 30m" | ""
  round_info: string;       // "Map 3" | "Bo3" | ""
  tournament_name: string;
  unix_timestamp: string;
  id: string;               // "12345/team-a-vs-team-b"
  match_page: string;
}

export type MatchStatus = "live" | "upcoming" | "completed";

export function getMatchStatus(match: VlrMatch): MatchStatus {
  if (match.time_until_match?.toLowerCase() === "live") return "live";
  if (match.score1 !== "" && match.score2 !== "") return "completed";
  return "upcoming";
}
