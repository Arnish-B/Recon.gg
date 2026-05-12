import { VlrMatch } from "@/types/vlr";
import { getMatches } from "@/lib/vlr";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 30;

export async function GET() {
  try {
    const matches = await getMatches();
    return NextResponse.json({ data: matches });
  } catch {
    return NextResponse.json({ data: [] as VlrMatch[] }, { status: 500 });
  }
}
