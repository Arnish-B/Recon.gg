import { VlrMatch } from "@/types/vlr";

const MOCK_MATCHES: VlrMatch[] = [
  {
    team1: "Team Liquid",
    team2: "Fnatic",
    score1: "1",
    score2: "1",
    flag1: "eu",
    flag2: "eu",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "LIVE",
    round_info: "Map 3",
    tournament_name: "VCT EMEA 2025 - League",
    unix_timestamp: "",
    id: "1001/team-liquid-vs-fnatic",
    match_page: "/1001/team-liquid-vs-fnatic",
  },
  {
    team1: "Sentinels",
    team2: "NRG",
    score1: "",
    score2: "",
    flag1: "us",
    flag2: "us",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "in 1h 45m",
    round_info: "Bo3",
    tournament_name: "VCT Americas 2025 - League",
    unix_timestamp: "",
    id: "1002/sentinels-vs-nrg",
    match_page: "/1002/sentinels-vs-nrg",
  },
  {
    team1: "Cloud9",
    team2: "LOUD",
    score1: "",
    score2: "",
    flag1: "us",
    flag2: "br",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "in 4h 20m",
    round_info: "Bo3",
    tournament_name: "VCT Americas 2025 - League",
    unix_timestamp: "",
    id: "1003/cloud9-vs-loud",
    match_page: "/1003/cloud9-vs-loud",
  },
  {
    team1: "T1",
    team2: "DRX",
    score1: "2",
    score2: "0",
    flag1: "kr",
    flag2: "kr",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "",
    round_info: "Bo3",
    tournament_name: "VCT Pacific 2025 - League",
    unix_timestamp: "",
    id: "1004/t1-vs-drx",
    match_page: "/1004/t1-vs-drx",
  },
  {
    team1: "Paper Rex",
    team2: "Gen.G",
    score1: "2",
    score2: "1",
    flag1: "sg",
    flag2: "kr",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "",
    round_info: "Bo3",
    tournament_name: "VCT Pacific 2025 - League",
    unix_timestamp: "",
    id: "1005/paper-rex-vs-geng",
    match_page: "/1005/paper-rex-vs-geng",
  },
  {
    team1: "NAVI",
    team2: "Team Vitality",
    score1: "0",
    score2: "2",
    flag1: "eu",
    flag2: "fr",
    team1_logo: "",
    team2_logo: "",
    time_until_match: "",
    round_info: "Bo3",
    tournament_name: "VCT EMEA 2025 - League",
    unix_timestamp: "",
    id: "1006/navi-vs-vitality",
    match_page: "/1006/navi-vs-vitality",
  },
];

export async function getMatches(): Promise<VlrMatch[]> {
  const apiUrl = process.env.VLR_API_URL;

  if (!apiUrl) {
    return MOCK_MATCHES;
  }

  try {
    const res = await fetch(`${apiUrl}/match?q=live_score`, {
      next: { revalidate: 30 }, // ISR: revalidate every 30s
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);

    const json = await res.json();

    // vlrggapi wraps data in { data: { segments: [...] } } or { data: [...] }
    const segments =
      json?.data?.segments ?? json?.data ?? json?.segments ?? [];

    return Array.isArray(segments) ? segments : MOCK_MATCHES;
  } catch {
    return MOCK_MATCHES;
  }
}
