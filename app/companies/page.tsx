"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Building2, Search, Film, ArrowUpLeft } from "lucide-react";

type Company = { id: number; name: string; logo_path: string | null; origin_country: string };

const image = (path: string | null, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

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
    <main className="min-h-screen bg-[#0b0b0d] text-[#f5f1e8] px-5 py-10" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-[#d9b66d] hover:underline">← חזרה לדף הבית</Link>
        <div className="mt-10 flex items-center gap-3">
          <Building2 className="text-[#d9b66d]" size={30} />
          <div><p className="text-xs text-[#d9b66d]">מאחורי עולם הקולנוע</p><h1 className="text-4xl font-black">חברות הפקה</h1></div>
        </div>
        <p className="mt-4 max-w-2xl text-[#aaa39a]">גלו את אולפני הקולנוע וחברות ההפקה, היכנסו לעמוד של כל חברה וגלו את הסרטים המשויכים אליה.</p>
        <form onSubmit={search} className="mt-8 flex max-w-2xl gap-2 rounded-xl bg-white p-2 text-[#171717]">
          <Search className="my-auto mr-2 text-neutral-500" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="חיפוש חברה, למשל Marvel או Warner Bros." className="min-w-0 flex-1 bg-transparent px-2 py-3 outline-none" />
          <button disabled={loading} className="rounded-lg bg-[#d9b66d] px-6 py-3 font-bold disabled:opacity-50">{loading ? "מחפשים..." : "חיפוש"}</button>
        </form>
        {error && <p role="alert" className="mt-5 text-red-300">{error}</p>}
        {!companies.length && !loading && !error && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[.03] p-10 text-center">
            <Film size={34} className="mx-auto text-[#d9b66d]" />
            <h2 className="mt-4 text-xl font-bold">איזו חברת הפקה מעניינת אתכם?</h2>
            <p className="mt-2 text-sm text-[#aaa39a]">חפשו Marvel Studios, Disney, Universal, Warner Bros. ועוד.</p>
          </div>
        )}
        {loading && <p className="mt-10 text-center text-[#d9b66d]">מחפשים חברות במאגר...</p>}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {companies.map(company => (
            <Link key={company.id} href={`/companies/${company.id}`} className="group rounded-2xl border border-white/10 bg-white/[.035] p-5 transition hover:border-[#d9b66d]/60 hover:bg-white/[.07]">
              <div className="flex h-24 items-center justify-center rounded-xl bg-black/30 p-3">
                {image(company.logo_path) ? <img src={image(company.logo_path)!} alt={company.name} className="max-h-full max-w-full object-contain" /> : <Building2 className="text-[#d9b66d]" size={38} />}
              </div>
              <h2 className="mt-4 font-bold group-hover:text-[#e8c77f]">{company.name}</h2>
              <p className="mt-1 text-xs text-[#88837c]">{company.origin_country || "מדינה לא ידועה"}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#d9b66d]">לצפייה בסרטים <ArrowUpLeft size={14} /></span>
            </Link>
          ))}
        </div>
        <p className="mt-12 text-xs text-[#77736e]">נתוני חברות ולוגואים מסופקים על ידי TMDB, בכפוף לתנאי השימוש והקרדיט שלהם.</p>
      </div>
    </main>
  );
}
