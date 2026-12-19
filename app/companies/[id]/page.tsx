"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, Film, Star } from "lucide-react";

type Company = { id: number; name: string; logo_path: string | null; origin_country: string; headquarters?: string; description?: string; homepage?: string };
type Movie = { id: number; title: string; original_title: string; overview: string; poster_path: string | null; release_date: string; vote_average: number };
const image = (path: string | null, size = "w500") => path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [company, setCompany] = useState<Company | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    fetch(`/api/companies/${id}?page=${page}`)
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
  }, [id, page]);

  return (
    <main className="page-shell" dir="rtl">
      <div className="page-container">
        <Link href="/companies" className="back-link"><ArrowRight size={16}/> כל חברות ההפקה</Link>
        {loading && <p className="loading-message">טוענים את פרטי החברה והסרטים...</p>}
        {error && <p role="alert" className="error-message">{error}</p>}
        {company && !error && <>
          <section className="company-hero">
            <div className="company-hero-logo">
              {image(company.logo_path) ? <img src={image(company.logo_path)!} alt={company.name}/> : <Building2 size={55}/>}
            </div>
            <div className="company-hero-copy">
              <p className="eyebrow">חברת הפקה / אולפן</p>
              <h1>{company.name}</h1>
              <p>{company.origin_country ? `מדינת מקור: ${company.origin_country}` : ""}{company.headquarters ? ` · מטה: ${company.headquarters}` : ""}</p>
              {company.homepage && <a href={company.homepage} target="_blank" rel="noreferrer">האתר הרשמי של החברה ↗</a>}
            </div>
          </section>
          {company.description && <p className="company-description">{company.description}</p>}
          <section className="filmography-section">
            <div className="filmography-heading">
              <div><p className="eyebrow">הקטלוג הקולנועי</p><h2>הסרטים המשויכים ל-{company.name}</h2><p>הסרטים שבהם החברה מופיעה כחברת הפקה בנתוני TMDB.</p></div>
              <span>עמוד {page} מתוך {totalPages}</span>
            </div>
            {!movies.length && !loading ? <div className="empty-state">לא נמצאו סרטים משויכים במאגר.</div> :
              <div className="movie-grid">
                {movies.map(movie => (
                  <article key={movie.id} className="movie-card">
                    <div className="movie-poster">
                      {image(movie.poster_path) ? <img src={image(movie.poster_path)!} alt={movie.title} loading="lazy"/> : <Film size={35}/>}
                      {movie.vote_average > 0 && <span className="movie-rating"><Star size={11} fill="currentColor"/>{movie.vote_average.toFixed(1)}</span>}
                    </div>
                    <h3>{movie.title || movie.original_title}</h3>
                    <p><CalendarDays size={12}/>{movie.release_date?.slice(0,4) || "שנה לא ידועה"}</p>
                  </article>
                ))}
              </div>}
            <div className="pagination">
              <button disabled={page <= 1 || loading} onClick={() => setPage(p => p - 1)}>הקודם</button>
              <span>{page} / {totalPages}</span>
              <button disabled={page >= totalPages || loading} onClick={() => setPage(p => p + 1)}>הבא</button>
            </div>
          </section>
        </>}
        <p className="data-credit">נתוני הסרטים מסופקים על ידי TMDB. שיוך חברה מבוסס על נתוני ההפקה במאגר ואינו מעיד בהכרח על בעלות בזכויות היוצרים.</p>
      </div>
    </main>
  );
}
