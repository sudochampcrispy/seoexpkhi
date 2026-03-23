import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar, User, BookOpen } from "lucide-react";

/* ─── Types ─── */
export interface TocSection {
  id: string;
  label: string;
}

export interface RelatedPost {
  title: string;
  href: string;
  category: string;
  readTime: string;
}

export interface BlogWrapperProps {
  /* Header meta */
  category: string;
  categoryColour?: string;
  readTime: string;
  date: string;
  author?: string;

  /* AI-optimisation content */
  tldr: string;
  keyTakeaways: string[];
  tocSections: TocSection[];

  /* Related posts — 3 max */
  relatedPosts: RelatedPost[];

  /* Main content */
  children: React.ReactNode;
}

/* ─── All 6 blogs as related posts pool ─── */
export const allBlogPosts: RelatedPost[] = [
  { title: "What is an SEO Expert? Role, Tools, Skills", href: "/blog/what-is-an-seo-expert", category: "SEO Fundamentals", readTime: "14 min" },
  { title: "10 Red Flags of a Fake SEO Expert in Pakistan", href: "/blog/seo-red-flags-pakistan", category: "Hiring Guide", readTime: "15 min" },
  { title: "SEO Expert vs SEO Agency — Which Model Wins?", href: "/blog/seo-expert-vs-seo-agency", category: "Hiring Guide", readTime: "12 min" },
  { title: "How Long Does SEO Take in Pakistan? A Realistic Timeline", href: "/blog/seo-results-timeline-pakistan", category: "SEO Timeline", readTime: "13 min" },
  { title: "How to Evaluate an SEO Proposal in Pakistan", href: "/blog/how-to-evaluate-seo-proposals", category: "Proposals", readTime: "11 min" },
  { title: "The Real ROI of Hiring an SEO Expert in Pakistan", href: "/blog/roi-of-hiring-seo-expert", category: "ROI", readTime: "12 min" },
];

/* ─── Component ─── */
const BlogWrapper = ({
  category,
  categoryColour = "bg-primary/10 text-primary border-primary/20",
  readTime,
  date,
  author = "Naveed Ganatra",
  tldr,
  keyTakeaways,
  tocSections,
  relatedPosts,
  children,
}: BlogWrapperProps) => {
  return (
    <>
      {/* ── Meta bar ── */}
      <div className="section-container max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 pt-6 pb-2">
          <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${categoryColour}`}>{category}</span>
          <span className="flex items-center gap-1 text-xs text-subtle"><Clock className="h-3.5 w-3.5" />{readTime} read</span>
          <span className="flex items-center gap-1 text-xs text-subtle"><Calendar className="h-3.5 w-3.5" />{date}</span>
          <span className="flex items-center gap-1 text-xs text-subtle"><User className="h-3.5 w-3.5" />{author}</span>
        </div>
      </div>

      {/* ── TLDR box — the single most AI-cited element ── */}
      <div className="section-container max-w-3xl mt-4">
        <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2 flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> TL;DR — Quick Summary
          </p>
          <p className="text-sm text-body leading-relaxed">{tldr}</p>
        </div>
      </div>

      {/* ── Key Takeaways — AI extracts numbered lists for featured snippets ── */}
      <div className="section-container max-w-3xl mt-4">
        <div className="rounded-xl border bg-card p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">Key Takeaways</p>
          <ol className="space-y-2">
            {keyTakeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-xs font-bold text-primary bg-primary/10 rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                <span className="text-sm text-body leading-relaxed">{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Table of Contents — always visible, functional anchor navigation ── */}
      <div className="section-container max-w-3xl mt-4 mb-2">
        <div className="rounded-xl border bg-card overflow-hidden">
          <div className="px-5 py-3 border-b flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-heading">Table of Contents</p>
          </div>
          <nav aria-label="Table of contents" className="px-5 py-4">
            <ol className="space-y-1.5">
              {tocSections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-center gap-2 text-sm text-body hover:text-primary transition-colors py-0.5"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(s.id);
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                        window.history.replaceState(null, "", `#${s.id}`);
                      }
                    }}
                  >
                    <span className="text-xs text-subtle font-mono w-5 shrink-0">{i + 1}.</span>
                    <span className="hover:underline underline-offset-2">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      {/* ── Main content ── */}
      {children}

      {/* ── Mid-content CTA (injected before related posts) ── */}
      <div className="section-padding">
        <div className="section-container max-w-3xl">
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="font-semibold text-heading text-sm mb-1">Want a free SEO audit for your Karachi business?</p>
              <p className="text-xs text-body">Naveed Ganatra at NG Digital reviews your site and shares exactly what is holding your rankings back — no obligation.</p>
            </div>
            <a
              href="https://wa.me/923232877850"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm shrink-0"
            >
              Get Free Audit <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Author card ── */}
      <div className="section-container max-w-3xl pb-4">
        <div className="rounded-xl border bg-card p-5 flex items-start gap-4">
          <img
            src="/naveed-ganatra.webp"
            alt="Naveed Ganatra — SEO Expert in Karachi"
            className="w-14 h-14 rounded-full object-cover shrink-0"
            loading="lazy"
          />
          <div>
            <p className="font-semibold text-heading text-sm mb-0.5">Naveed Ganatra</p>
            <p className="text-xs text-subtle mb-2">SEO Expert · NG Digital · Bahadurabad, Karachi · Practising since 2014</p>
            <p className="text-xs text-body leading-relaxed">10+ years of active SEO campaign management across Pakistan, USA, UK, and UAE markets. Founder of NG Digital and ProSEOToolkit.com. Google and Ahrefs certified.</p>
            <div className="flex gap-3 mt-3">
              <a href="https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">LinkedIn →</a>
              <a href="https://www.youtube.com/@naveedganatra" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">YouTube →</a>
              <Link to="/case-studies" className="text-xs text-primary hover:underline">Case Studies →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Related posts — internal linking depth signal ── */}
      {relatedPosts.length > 0 && (
        <div className="section-padding surface-sunken">
          <div className="section-container max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-4">Continue Reading</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedPosts.map(post => (
                <Link key={post.href} to={post.href} className="metric-card group">
                  <span className="text-xs text-primary font-medium mb-1 block">{post.category}</span>
                  <p className="text-sm font-semibold text-heading group-hover:text-primary transition-colors leading-snug mb-2">{post.title}</p>
                  <span className="text-xs text-subtle flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogWrapper;
