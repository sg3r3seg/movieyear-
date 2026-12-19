"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, Film, Star } from "lucide-react";

type Company = { id: number; name: string; logo_path: string | null; origin_country: string; headquarters?: string; description?: string; homepage?: string };
type Movie = { id: number; title: string; original_title: string; overview: string; poster_path: string | null; release_date: string; vote_average: number };

const image = (path: string | null, size = "w500") => path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  const [company, setCompany] = useState<Company | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    fetch(`/api/companies/${params.id}?page=${page}`)
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "לא ניתן לטעון את החברה.");
        if (active) {
          setCompany(data.company);
          setMovies(data.movies || []);
          setTotalPages(data.total_pages || 1);
        }
      })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "שגיאה בטעינת החברה."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [params.id, page]);

  return (
    <main className="min-h-screen bg-[#0b0b0d] px-5 py-8 text-[#f5f1e8]" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <Link href="/companies" className="inline-flex items-center gap-2 text-sm text-[#d9b66d] hover:underline"><ArrowRight size={16}/> כל חברות ההפקה</Link>
        {loading && <p className="mt-16 text-center text-[#d9b66d]">טוענים את פרטי החברה והסרטים...</p>}
        {error && <p role="alert" className="mt-10 rounded-xl border border-red-400/20 bg-red-400/5 p-5 text-red-200">{error}</p>}
        {company && !error && <>
          <section className="mt-8 flex flex-col gap-6 rounded-3xl border border-[#d9b66d]/20 bg-gradient-to-l from-[#241d12] to-[#121214] p-7 sm:flex-row sm:items-center">
            <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-black/30 p-5 sm:w-56">
              {image(company.logo_path, "w500") ? <img src={image(company.logo_path, "w500")!} alt={company.name} className="max-h-full max-w-full object-contain"/> : <Building2 size={55} className="text-[#d9b66d]"/>}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-[#d9b66d]">חברת הפקה / אולפן</p>
              <h1 className="mt-2 text-4xl font-black">{company.name}</h1>
              <p className="mt-3 text-sm text-[#aaa39a]">{company.origin_country ? `מדינת מקור: ${company.origin_country}` : ""}{company.headquarters ? ` · מטה: ${company.headquarters}` : ""}</p>
              {company.homepage && <a href={company.homepage} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-[#e6c77f] underline">האתר הרשמי של החברה ↗</a>}
            </div>
          </section>
          {company.description && <p className="mt-7 max-w-4xl leading-8 text-[#aaa39a]">{company.description}</p>}
          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div><p className="text-xs text-[#d9b66d]">הקטלוג הקולנועי</p><h2 className="mt-1 text-2xl font-extrabold">הסרטים המשויכים ל-{company.name}</h2><p className="mt-1 text-sm text-[#88837c]">הסרטים שבהם החברה מופיעה כחברת הפקה בנתוני TMDB.</p></div>
              <span className="text-xs text-[#88837c]">עמוד {page} מתוך {totalPages}</span>
            </div>
            {!movies.length && !loading ? <div className="mt-8 rounded-xl border border-white/10 p-8 text-center text-[#aaa39a]">לא נמצאו סרטים משויכים במאגר.</div> :
              <div className="mt-7 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                {movies.map(movie => (
                  <article key={movie.id} className="min-w-0">
                    <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-white/5">
                      {image(movie.poster_path) ? <img src={image(movie.poster_path)!} alt={movie.title} loading="lazy" className="h-full w-full object-cover"/> : <div className="flex h-full items-center justify-center"><Film className="text-[#8f774b]" size={35}/></div>}
                      {movie.vote_average > 0 && <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-xs text-[#f0cb77]"><Star size={11} fill="currentColor"/>{movie.vote_average.toFixed(1)}</span>}
                    </div>
                    <h3 className="mt-3 truncate text-sm font-bold">{movie.title || movie.original_title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#88837c]"><CalendarDays size={12}/>{movie.release_date?.slice(0,4) || "שנה לא ידועה"}</p>
                  </article>
                ))}
              </div>}
            <div className="mt-9 flex items-center justify-center gap-4">
              <button disabled={page <= 1 || loading} onClick={() => setPage(p => p - 1)} className="rounded-lg border border-white/15 px-5 py-2 text-sm disabled:opacity-30">הקודם</button>
              <span className="text-sm text-[#aaa39a]">{page} / {totalPages}</span>
              <button disabled={page >= totalPages || loading} onClick={() => setPage(p => p + 1)} className="rounded-lg border border-[#d9b66d]/40 px-5 py-2 text-sm text-[#e6c77f] disabled:opacity-30">הבא</button>
            </div>
          </section>
        </>}
        <p className="mt-16 text-center text-xs text-[#77736e]">נתוני הסרטים מסופקים על ידי TMDB. שיוך חברה לסרט מבוסס על נתוני ההפקה במאגר ואינו מעיד בהכרח על בעלות בזכויות היוצרים.</p>
      </div>
    </main>
  );
}
