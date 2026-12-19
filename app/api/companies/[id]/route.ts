import { NextRequest, NextResponse } from "next/server";
import { getCompany, getCompanyMovies } from "@/src/lib/tmdb";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: Context) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);
  const page = Math.max(1, Number(request.nextUrl.searchParams.get("page") ?? "1") || 1);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json({ error: "מזהה חברה לא תקין." }, { status: 400 });
  }

  try {
    const [company, movies] = await Promise.all([getCompany(id), getCompanyMovies(id, page)]);
    return NextResponse.json({ company, movies: movies.results, page: movies.page, total_pages: movies.total_pages, total_results: movies.total_results });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "לא ניתן לטעון את פרטי החברה." },
      { status: 503 }
    );
  }
}
