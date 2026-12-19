import { NextRequest, NextResponse } from "next/server";
import { searchCompanies } from "@/src/lib/tmdb";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (query.length < 2) return NextResponse.json({ results: [] });

  try {
    const data = await searchCompanies(query);
    return NextResponse.json({ results: data.results ?? [] });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "שגיאה בחיפוש חברות." },
      { status: 503 }
    );
  }
}
