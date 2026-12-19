const BASE = "https://api.themoviedb.org/3";

export type Company = {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
  description?: string;
  headquarters?: string;
  homepage?: string;
  parent_company?: Company | null;
};

export type Movie = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};

async function tmdb<T>(path: string): Promise<T> {
  const token = process.env.TMDB_API_READ_ACCESS_TOKEN;
  if (!token) throw new Error("חיבור TMDB לא הוגדר. יש להוסיף TMDB_API_READ_ACCESS_TOKEN למשתני הסביבה.");

  const response = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    next: { revalidate: 3600 }
  });

  if (!response.ok) throw new Error("לא ניתן לקבל נתונים מ-TMDB כרגע.");
  return response.json() as Promise<T>;
}

export async function searchCompanies(query: string) {
  const params = new URLSearchParams({ query, page: "1" });
  return tmdb<{ results: Company[] }>(`/search/company?${params}`);
}

export async function getCompany(id: number) {
  return tmdb<Company>(`/company/${id}`);
}

export async function getCompanyMovies(id: number, page = 1) {
  const params = new URLSearchParams({ page: String(page), language: "he-IL" });
  return tmdb<{ results: Movie[]; page: number; total_pages: number; total_results: number }>(
    `/discover/movie?with_companies=${id}&sort_by=primary_release_date.desc&${params}`
  );
}

export function tmdbImage(path: string | null, size = "w500") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
