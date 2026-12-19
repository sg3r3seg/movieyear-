"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Building2, Search, Film, ArrowUpLeft } from "lucide-react";

type Company = { id: number; name: string; logo_path: string | null; origin_country: string };
const image = (path: string | null) => path ? `https://image.tmdb.org/t/p/w500${path}` : null;

export default function CompaniesPage() {
  const [query, setQuery] = useState("");
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim().length < 2) return;
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/companies?q=${encodeURIComponent(query.trim())}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "החיפוש נכשל.");
      setCompanies(data.results || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "לא ניתן לחפש חברות כרגע.");
      setCompanies([]);
    } finally { setLoading(false); }
  }

  return (
    <main className="page-shell" dir="rtl">
      <div className="page-container">
        <Link href="/" className="back-link">← חזרה לדף הבית</Link>
        <header className="page-heading">
          <span className="heading-icon"><Building2 size={25} /></span>
          <div><p className="eyebrow">מאחורי עולם הקולנוע</p><h1>חברות הפקה</h1></div>
        </header>
        <p className="page-intro">גלו את אולפני הקולנוע וחברות ההפקה, היכנסו לעמוד של כל חברה וגלו את הסרטים המשויכים אליה.</p>
        <form onSubmit={search} className="company-search">
          <Search className="search-symbol" size={20} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="חיפוש חברה, למשל Marvel או Warner Bros." aria-label="חיפוש חברת הפקה" />
          <button disabled={loading}>{loading ? "מחפשים..." : "חיפוש"}</button>
        </form>
        {error && <p role="alert" className="error-message">{error}</p>}
        {!companies.length && !loading && !error && (
          <div className="empty-state">
            <Film size={34} />
            <h2>איזו חברת הפקה מעניינת אתכם?</h2>
            <p>חפשו Marvel Studios, Disney, Universal, Warner Bros. ועוד.</p>
          </div>
        )}
        {loading && <p className="loading-message">מחפשים חברות במאגר...</p>}
        <div className="company-grid">
          {companies.map(company => (
            <Link key={company.id} href={`/companies/${company.id}`} className="company-card">
              <div className="company-logo">
                {image(company.logo_path) ? <img src={image(company.logo_path)!} alt={company.name} /> : <Building2 size={38} />}
              </div>
              <h2>{company.name}</h2>
              <p>{company.origin_country || "מדינה לא ידועה"}</p>
              <span>לצפייה בסרטים <ArrowUpLeft size={14} /></span>
            </Link>
          ))}
        </div>
        <p className="data-credit">נתוני חברות ולוגואים מסופקים על ידי TMDB, בכפוף לתנאי השימוש והקרדיט שלהם.</p>
      </div>
    </main>
  );
}
