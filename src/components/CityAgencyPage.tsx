import { Link } from "react-router-dom";
import { ArrowRight, MapPin, CheckCircle2, Star } from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { organizationSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";

/*
  KORAY FRAMEWORK NOTE:
  City pages are SATELLITE topical pages — not clones of the Karachi agency page.
  They exist to: establish geographic entity associations, rank for city-specific queries,
  and pass authority to the main /seo-agency-karachi page via internal links.
  
  Structure: Hero → City Economy (unique) → City Industries → City Areas →
             City-Specific FAQ → Bridge to Karachi page → CTA
  
  NO: generic services grid, pricing table, why-choose bullets, tools list,
      how-to-choose guide, or any content already on the Karachi page.
*/

export interface CityIndustry { title: string; desc: string; link: string; }
export interface CityArea { name: string; link?: string; desc: string; }
export interface CityFaq { q: string; a: string; }

export interface CityPageProps {
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  city: string;
  province: string;
  citySlug: string;
  /* Unique topical angle — the ONE thing that makes this page different */
  uniqueAngle: string;
  /* Hero */
  heroH1Suffix: string;     // goes after "SEO Agency in [City]"
  heroPara1: string;
  heroPara2: string;
  /* City economy — 3-4 unique paragraphs, specific entity names */
  economyTitle: string;
  economyParas: string[];
  /* Stats — city-specific, not generic */
  stats: { value: string; label: string }[];
  /* Industries — 5-6 city-specific, not a generic 12-industry list */
  industries: CityIndustry[];
  /* Areas — local SEO signal */
  areas: CityArea[];
  /* FAQs — city-specific ONLY, not pricing/red-flags (those are on Karachi page) */
  faqs: CityFaq[];
  /* Pricing CTA text */
  priceStart?: string;
  /* Sister city */
  sisterCity?: { name: string; slug: string };
}

const Stars = () => (
  <div className="flex gap-0.5 mb-3">
    {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
  </div>
);

const testimonials = [
  { name: "Ahmed Raza", role: "CEO, Karachi Logistics Co.", text: "420% organic traffic growth in 6 months. Our key keyword went from page 5 to position 1." },
  { name: "Dr. Sarah Mirza", role: "Director, Beverly Hills Dental Clinic", text: "Ranked #1 for a highly competitive keyword within 7 months. Patient inquiries up 280%." },
];

export const CityAgencyPage = ({
  metaTitle, metaDescription, canonical,
  city, province, citySlug,
  uniqueAngle, heroH1Suffix, heroPara1, heroPara2,
  economyTitle, economyParas,
  stats, industries, areas, faqs,
  priceStart = "PKR 35,000",
  sisterCity,
}: CityPageProps) => {

  const breadcrumb = buildBreadcrumb([
    { name: "Home", url: "https://seoexpertinkarachi.com/" },
    { name: "SEO Agency Karachi", url: "https://seoexpertinkarachi.com/seo-agency-karachi" },
    { name: `SEO Agency ${city}`, url: canonical },
  ]);

  const webPage = buildWebPage({
    name: `SEO Agency ${city} — NG Digital`,
    description: metaDescription,
    url: canonical,
  });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `SEO Agency ${city}`,
    description: `NG Digital provides full-service SEO in ${city} — technical optimisation, content strategy, and link building for measurable organic growth.`,
    provider: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com" },
    areaServed: { "@type": "City", name: city, containedInPlace: { "@type": "Country", name: "Pakistan" } },
    serviceType: "Search Engine Optimization",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Layout>
      <SeoHead title={metaTitle} description={metaDescription} canonical={canonical} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={webPage} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <main>

        {/* ══ 1. HERO ══ */}
        <section className="hero-surface section-padding" aria-label={`SEO Agency ${city}`}>
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="section-eyebrow mb-4">NG Digital · {city}, {province}</p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-6 leading-[1.1]">
                  SEO Agency in {city}
                  <span className="block mt-2 text-primary">— {heroH1Suffix}</span>
                </h1>
                <div className="flex items-start gap-4 rounded-xl border bg-card p-4 mb-5">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">NG</div>
                  <div>
                    <p className="font-semibold text-heading text-sm">NG Digital</p>
                    <p className="text-xs text-subtle">Specialising in: {uniqueAngle}</p>
                  </div>
                </div>
                <p className="text-lg text-body mb-4" dangerouslySetInnerHTML={{ __html: heroPara1 }} />
                <p className="text-base text-body mb-8" dangerouslySetInnerHTML={{ __html: heroPara2 }} />
                <div className="flex flex-wrap gap-3 mb-8">
                  {["Google Certified", "10+ Years Experience", "50+ Campaigns", "4.9★ Rating"].map(t => (
                    <span key={t} className="pill">{t}</span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Free SEO Consultation <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link to="/seo-agency-karachi" className="btn-ghost">NG Digital Agency →</Link>
                </div>
              </div>
              <LeadGenForm />
            </div>
          </div>
        </section>

        {/* ══ 2. STATS — city-specific ══ */}
        <section className="stats-band section-padding-sm" aria-label={`${city} market metrics`}>
          <div className="section-container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {stats.map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-1">{s.value}</p>
                  <p className="text-sm font-semibold text-white/80">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 3. CITY ECONOMY — 100% unique per city ══ */}
        <section className="section-padding surface-sunken" aria-label={`SEO landscape in ${city}`}>
          <div className="section-container">
            <div className="max-w-4xl mx-auto">
              <p className="section-eyebrow mb-3">Market Context</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">{economyTitle}</h2>
              <div className="space-y-4 text-body">
                {economyParas.map((p, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
              {sisterCity && (
                <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <p className="text-sm text-body">
                    Also serving the twin-city area:{" "}
                    <Link to={`/seo-agency-${sisterCity.slug}`} className="text-primary font-semibold hover:underline">
                      SEO Agency {sisterCity.name} →
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══ 4. CITY INDUSTRIES — 5-6 city-specific only ══ */}
        <section className="section-padding" aria-label={`Key industries for SEO in ${city}`}>
          <div className="section-container">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="section-eyebrow mb-3">Priority Industries</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Key Industries for SEO in {city}
              </h2>
              <p className="text-body">
                {city}'s economy has specific industries where organic search delivers the highest ROI. These are the sectors where NG Digital focuses campaign energy for {city}-based clients.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {industries.map(ind => (
                <Link key={ind.title} to={ind.link} className="metric-card group">
                  <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm">{ind.title}</h3>
                  <p className="text-xs text-body mb-3">{ind.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">Learn more <ArrowRight className="h-3 w-3" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 5. CITY AREAS ══ */}
        <section className="section-padding surface-sunken" aria-label={`Local SEO areas in ${city}`}>
          <div className="section-container">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="section-eyebrow mb-3">Hyperlocal SEO</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Local SEO Across {city} Areas
              </h2>
              <p className="text-body">
                NG Digital targets specific {city} neighbourhoods and commercial zones with dedicated content, localised Google Business Profile optimisation, and geo-targeted keyword strategies that capture "near me" and area-specific queries.
              </p>
            </div>
            {areas[0]?.link ? (
              <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
                {areas.map(area => (
                  <Link key={area.name} to={area.link!} className="area-pill text-sm">
                    <MapPin className="h-3.5 w-3.5 text-primary" />{area.name}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {areas.map(area => (
                  <div key={area.name} className="metric-card flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-heading text-sm">{area.name}</h3>
                      <p className="text-xs text-body mt-0.5">{area.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ══ 6. TWO TESTIMONIALS ══ */}
        <section className="section-padding" aria-label="Client results">
          <div className="section-container">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="section-eyebrow mb-3">Proven Results</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Results NG Digital Delivers
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-8">
              {testimonials.map(t => (
                <article key={t.name} className="metric-card">
                  <Stars />
                  <p className="text-sm text-body mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-heading text-xs">{t.name}</p>
                      <p className="text-xs text-subtle">{t.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-center text-sm">
              <Link to="/case-studies" className="text-primary font-semibold hover:underline">
                View full case studies with data →
              </Link>
            </p>
          </div>
        </section>

        {/* ══ 7. CITY-SPECIFIC FAQ ══ */}
        <section className="section-padding surface-sunken" aria-label={`FAQ SEO in ${city}`}>
          <div className="section-container">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="section-eyebrow mb-3">FAQ</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Questions About SEO in {city}
              </h2>
              <p className="text-body">City-specific questions about {city}'s search market, industries, and what SEO looks like in this specific context.</p>
            </div>
            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="faq-item" open={i === 0}>
                  <summary className="cursor-pointer font-semibold text-heading list-none flex items-center justify-between px-5 py-4 text-sm">
                    {f.q}
                    <span className="ml-4 text-primary text-xl shrink-0">+</span>
                  </summary>
                  <div className="px-5 pb-4">
                    <p className="text-sm text-body leading-relaxed">{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 8. BRIDGE TO KARACHI PAGE — authority pass ══ */}
        <section className="section-padding" aria-label="NG Digital full services">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-7 text-center">
                <p className="section-eyebrow mb-3">NG Digital Full Services</p>
                <h2 className="text-2xl font-bold mb-4 text-heading">
                  Need Full Service Details, Pricing & Case Studies?
                </h2>
                <p className="text-body mb-6">
                  This page covers SEO in {city} specifically. For complete service descriptions, transparent pricing packages, client case studies, and the full NG Digital methodology — visit the main agency page.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/seo-agency-karachi" className="btn-primary">
                    NG Digital — Full Agency Services <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/seo-packages" className="btn-ghost">
                    View Pricing Packages
                  </Link>
                </div>
                <p className="text-xs text-subtle mt-4">Packages starting from {priceStart}/month · Month-to-month · No contracts</p>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { label: "SEO Expert in Karachi", href: "/", sub: "1-on-1 expert engagement" },
                  { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full agency services" },
                  { label: "SEO Packages", href: "/seo-packages", sub: "Transparent pricing" },
                ].map(l => (
                  <Link key={l.label} to={l.href} className="metric-card text-center group">
                    <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                    <p className="text-xs text-subtle">{l.sub}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CtaBanner heading={`Ready to Grow Your ${city} Business with SEO?`} />
      </main>
    </Layout>
  );
};

export default CityAgencyPage;
