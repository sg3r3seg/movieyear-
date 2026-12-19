import Link from "next/link";
import { Building2, Clapperboard, Search, Film, ArrowLeft } from "lucide-react";

export default function HomePage() {
  return (
    <main className="home-shell" dir="rtl">
      <header className="home-header">
        <Link href="/" className="movieyear-brand"><span className="brand-icon"><Film size={22}/></span><span>MOVIE<span>YEAR</span></span></Link>
        <nav><Link href="/companies">חברות הפקה</Link><a href="#about">על MOVIEYEAR</a></nav>
        <Link href="/companies" className="header-action">גלו חברות <ArrowLeft size={16}/></Link>
      </header>
      <section className="home-hero">
        <div className="hero-eyebrow"><span/> ארכיון הקולנוע העולמי</div>
        <h1>כל סרט.<br/><em>כל שנה.</em> כל הסיפורים.</h1>
        <p>מגלים את עולם הקולנוע – מהסרטים החדשים ועד הקלאסיקות, ומכירים את האולפנים והחברות שעומדים מאחוריהם.</p>
        <div className="home-actions">
          <Link href="/companies" className="primary-action"><Building2 size={18}/> חיפוש חברות הפקה</Link>
          <a href="#about" className="secondary-action"><Search size={18}/> מה אפשר לגלות?</a>
        </div>
        <div className="hero-decoration" aria-hidden="true"><Clapperboard size={112}/></div>
      </section>
      <section className="home-features" id="about">
        <article><span><Building2 size={22}/></span><h2>חברות הפקה</h2><p>חפשו אולפנים כמו Marvel, Disney ו-Warner Bros. וגלו את הסרטים המשויכים אליהם.</p><Link href="/companies">לכל חברות ההפקה ←</Link></article>
        <article><span><Film size={22}/></span><h2>סרטים מכל השנים</h2><p>גלו סרטים מתקופות שונות, עם פוסטרים, שנות יציאה ופרטים על ההפקה.</p></article>
        <article><span><Clapperboard size={22}/></span><h2>מאחורי הסרטים</h2><p>הכירו את האולפנים והחברות שלוקחים חלק ביצירת הסרטים ובהפצתם.</p></article>
      </section>
      <footer className="home-footer"><span>MOVIEYEAR</span><p>כל סרט. כל שנה. כל הזיכרונות.</p></footer>
    </main>
  );
}
