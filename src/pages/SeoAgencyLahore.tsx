import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, MapPin, Star, Search, Globe,
  BarChart3, Zap, TrendingUp, Layers, Target, ShieldCheck,
  FileSearch, Users, Award, Clock, Wrench,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";

/* ─── Lahore-specific structured data ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Agency Lahore", url: "https://seoexpertinkarachi.com/seo-agency-lahore" },
]);

const webPage = buildWebPage({
  name: "SEO Agency Lahore — NG Digital",
  description: "NG Digital delivers expert SEO services in Lahore for IT companies, real estate developers, education institutions, and e-commerce brands. Punjab's digital capital needs a different SEO strategy — get a free consultation.",
  url: "https://seoexpertinkarachi.com/seo-agency-lahore",
});

const lahoreServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Agency Lahore",
  description: "NG Digital provides full-service SEO in Lahore — technical optimisation, semantic content, and link building for Pakistan's cultural and IT capital.",
  provider: {
    "@type": "Organization",
    name: "NG Digital",
    url: "https://seoexpertinkarachi.com",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  areaServed: { "@type": "City", name: "Lahore", containedInPlace: { "@type": "Country", name: "Pakistan" } },
  serviceType: "Search Engine Optimization",
  offers: {
    "@type": "Offer",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "PKR", price: "40000", description: "Starting from PKR 40,000/month" },
  },
};

const lahoreAggRating = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NG Digital — SEO Agency Lahore",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "50", bestRating: "5" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an SEO agency in Lahore and what does it do?",
      acceptedAnswer: { "@type": "Answer", text: "An SEO agency in Lahore is an organisation that provides systematic search engine optimisation services — technical SEO, content strategy, and link acquisition — to help Lahore businesses rank higher on Google and capture organic traffic that converts to revenue. Lahore's specific market demands expertise in bilingual keyword targeting (English for IT and corporate queries, Urdu for consumer and property searches), understanding of Punjab's seasonal search patterns (DHA launch spikes, university enrollment cycles), and deep knowledge of the competitive dynamics in IT, real estate, and education — the three highest-intent verticals in Punjab's digital economy." },
    },
    {
      "@type": "Question",
      name: "What makes Lahore's SEO market different from Karachi or Islamabad?",
      acceptedAnswer: { "@type": "Answer", text: "Lahore's search landscape is shaped by three forces that don't exist at the same scale elsewhere in Pakistan. First, the IT sector: Lahore has produced more VC-backed startups than any other Pakistani city, and Arfa Software Technology Park alone houses 300+ tech companies needing specialist software SEO. Second, real estate: DHA Lahore, Bahria Town, and Lake City generate massive phase-specific search demand with predictable seasonal spikes that most agencies completely miss. Third, education: LUMS, UET, and University of Lahore create enrollment-intent searches year-round, and the MDCAT/CSS coaching industry is one of the most competitive SEO battlegrounds in Pakistan." },
    },
    {
      "@type": "Question",
      name: "How much does SEO cost for Lahore businesses?",
      acceptedAnswer: { "@type": "Answer", text: "NG Digital's SEO packages for Lahore businesses start from PKR 40,000/month for local service businesses (healthcare, restaurants, retail) and scale to PKR 200,000+/month for competitive IT, real estate, and e-commerce campaigns. Lahore's higher competitive intensity compared to smaller cities means achieving first-page rankings for terms like 'DHA Lahore property' or 'software development company Lahore' requires more content production and link building than the same effort in Faisalabad or Multan. All engagements are month-to-month with transparent deliverables." },
    },
    {
      "@type": "Question",
      name: "How long does SEO take for Lahore businesses?",
      acceptedAnswer: { "@type": "Answer", text: "Timeline varies significantly by vertical. Local service searches in residential areas (Gulberg healthcare, Johar Town restaurants) with Google Business Profile optimisation typically show ranking movements within 45–60 days. Competitive IT service keywords ('software development company Lahore,' 'mobile app developer Pakistan') require 5–7 months for meaningful positions because dozens of well-funded companies are already competing. Real estate keywords tied to DHA and Bahria Town phases require understanding seasonal launch patterns — ranking before a DHA launch announcement is worth 10x the same ranking three months later." },
    },
    {
      "@type": "Question",
      name: "Which Lahore areas benefit most from local SEO?",
      acceptedAnswer: { "@type": "Answer", text: "Gulberg and DHA Lahore have the highest-value local search queries but also the most competition. Johar Town has very high 'near me' search volume with moderate competition — an ideal local SEO investment zone for healthcare, education, and food businesses. Model Town generates consistent professional service searches (lawyers, accountants, consultants). Bahria Town Lahore has a captive, high-income search audience within a gated community where early SEO movers dominate. Areas like Township and Allama Iqbal Town have high search volume, low SEO investment, and strong first-mover potential for local service businesses." },
    },
  ],
};

/* ─── Page data ─── */
const lahoreStats = [
  { value: "13M+", label: "Lahore Metro Population", sub: "Pakistan's second-largest city" },
  { value: "300+", label: "IT Companies at Arfa Tower", sub: "The tech startup hub at the heart of Lahore's IT economy" },
  { value: "320%+", label: "Avg. Traffic Growth", sub: "Across NG Digital's active Lahore campaigns" },
  { value: "Bilingual", label: "Search Market", sub: "English (IT + corporate) meets Urdu (consumer + property)" },
];

const lahoreKeywordSectors = [
  {
    sector: "IT & Software",
    intent: "B2B / Commercial",
    language: "English",
    competition: "Very High",
    exampleQueries: ["software development company Lahore", "mobile app developer Pakistan", "UI/UX design agency Lahore"],
    insight: "Arfa Tower and DHA tech corridor companies invest heavily in content marketing. Ranking here means publishing a library of expert content on your niche — not just a services page.",
  },
  {
    sector: "Real Estate",
    intent: "Commercial / Transactional",
    language: "Urdu + English",
    competition: "High + Seasonal",
    exampleQueries: ["DHA Lahore plot price", "Bahria Town Lahore 10 marla", "Lake City Lahore apartments"],
    insight: "Phase launch announcements create massive short-term search spikes. Ranking for scheme-specific keywords BEFORE launch is 10x more valuable than ranking after.",
  },
  {
    sector: "Education & Coaching",
    intent: "Informational / Navigational",
    language: "English + Urdu",
    competition: "High",
    exampleQueries: ["best MDCAT coaching Lahore", "CSS preparation academy Lahore", "LUMS admission 2026"],
    insight: "Enrollment intent peaks in April–July and November–January. Coaching academies that build content ahead of season capture the majority of clicks.",
  },
  {
    sector: "Healthcare",
    intent: "Local / Transactional",
    language: "Urdu dominant",
    competition: "Medium",
    exampleQueries: ["best dermatologist Gulberg Lahore", "eye specialist DHA Lahore", "dental clinic Johar Town"],
    insight: "Healthcare is where Google applies its strictest quality checks — your content needs visible doctor credentials and clinic certifications to rank. Google Business Profile reviews carry disproportionate weight here.",
  },
  {
    sector: "Fashion & E-commerce",
    intent: "Transactional",
    language: "English + Urdu",
    competition: "Medium-High",
    exampleQueries: ["lawn suit online Pakistan", "women fashion brands Lahore", "unstitched collection 2026"],
    insight: "Liberty Market and Gulberg fashion brands moving online face intense category-level competition. Product schema and seasonal content clusters are the key differentiators.",
  },
  {
    sector: "Restaurants & Food",
    intent: "Local / Navigational",
    language: "English + Urdu",
    competition: "Medium",
    exampleQueries: ["best BBQ restaurant Lahore", "desi food MM Alam Road", "cafe near Gulberg"],
    insight: "GBP is the primary ranking surface for restaurant queries. Review velocity, photo optimisation, and correct category selection matter more than website SEO for food businesses.",
  },
];

const lahoreProcess = [
  {
    step: "01",
    title: "Lahore Market Audit",
    desc: "Full technical audit + Lahore-specific competitive landscape mapping. We identify which of your target keywords are dominated by IT companies, which by real estate portals, and which have genuine white space — because the strategy for each is completely different.",
  },
  {
    step: "02",
    title: "Bilingual Keyword Architecture",
    desc: "Separate keyword maps for English and Urdu intent across Lahore's neighbourhoods. DHA and Gulberg queries skew English and quality-comparison. Anarkali and Township queries skew Urdu and price-comparison. We map intent before writing a single word of content.",
  },
  {
    step: "03",
    title: "Content That Builds Your Authority",
    desc: "A library of related pages built around Lahore's highest-value topics — not generic 'SEO services' pages. For IT companies: capability pages, case studies, technology comparisons. For real estate: scheme-specific pages, area guides, launch-readiness content.",
  },
  {
    step: "04",
    title: "Technical Foundation",
    desc: "Google speed and usability fixes, structured labels for your business type (LocalBusiness, Service, FAQPage, Product as appropriate), crawl optimisation, and mobile performance tuning for Lahore's predominantly 4G mobile audience.",
  },
  {
    step: "05",
    title: "Link Acquisition — Punjab Focus",
    desc: "High-DR backlinks from Pakistani tech publications (TechJuice, ProPakistani), real estate portals, and educational media. Guest posts on authoritative Pakistani domains. Local citation building across Lahore business directories.",
  },
  {
    step: "06",
    title: "Reporting & Iteration",
    desc: "Monthly reports tracking keyword positions, how often people click your listing, Google's speed scores, and conversion metrics. Every month's data feeds the next cycle — doubling down on what's working, pivoting away from what isn't.",
  },
];

const whyLahore = [
  {
    title: "We understand Lahore's seasonal patterns",
    body: "DHA Lahore phase launches. University enrollment windows. Eid fashion surges. Wedding season restaurant bookings. Most SEO agencies apply the same strategy year-round and miss these peaks entirely. NG Digital builds seasonal content calendars that front-load ranking efforts before demand spikes.",
  },
  {
    title: "Bilingual execution, not just bilingual claims",
    body: "Most agencies say they do 'English and Urdu SEO.' NG Digital builds separate keyword maps for each language, maps what each language audience is actually trying to find, and creates distinct content for each audience — because a DHA property buyer and an Anarkali bulk buyer need completely different pages.",
  },
  {
    title: "IT sector expertise beyond 'tech company SEO'",
    body: "Lahore's software houses and startups need a different approach: feature comparison pages, technical documentation, integration guides, and international buyer content. NG Digital has done this for Lahore software companies selling internationally — not adapted a generic template.",
  },
  {
    title: "Real estate SEO with scheme-level depth",
    body: "Every DHA phase, every Bahria Town block, every Lake City sector has its own search demand profile. Generic 'property in Lahore' targeting captures a fraction of available intent. NG Digital maps scheme-specific keyword clusters and builds the content architecture to rank for all of them.",
  },
];

const lahoreAreas = [
  { name: "Gulberg", link: "/seo-agency-lahore/gulberg", insight: "Corporate offices, upscale retail, medical clinics, and restaurants. English-dominant, quality-first search behaviour. Highest CPC market in Lahore — organic ranking here has exceptional ROI." },
  { name: "DHA Lahore", link: "/seo-agency-lahore/dha-lahore", insight: "Premium residential with phase-specific property search demand. Healthcare, education, and food businesses serving DHA command premium prices — local SEO visibility here converts at above-average rates." },
  { name: "Johar Town", link: "/seo-agency-lahore/johar-town", insight: "High-density residential with massive 'near me' search volume. Healthcare, education, and food are the dominant categories. Moderate competition makes this an excellent local SEO investment zone." },
  { name: "Model Town", link: "/seo-agency-lahore/model-town", insight: "Established professional-class residential area with strong demand for legal, accounting, and medical services. Urdu-English bilingual market." },
  { name: "Bahria Town Lahore", link: "/seo-agency-lahore/bahria-town", insight: "Captive high-income community with specific phase-based property searches. Businesses inside Bahria Town benefit from hyper-local SEO that competitors outside cannot replicate." },
  { name: "Township", link: "/seo-agency-lahore/township", insight: "High-population western zone with significant untapped local SEO opportunity. Most businesses here have no SEO — first-mover positions available at low investment." },
  { name: "Allama Iqbal Town", link: "/seo-agency-lahore/allama-iqbal-town", insight: "Large established neighbourhood with diversified commercial activity. Strong healthcare and education search volume with moderate competition." },
  { name: "Garden Town", link: "/seo-agency-lahore/garden-town", insight: "Upscale residential with premium service demand. Professional services and healthcare benefit from Gulberg-adjacent consumer behaviour." },
  { name: "Mall Road", link: "/seo-agency-lahore/mall-road", insight: "Lahore's historic commercial and institutional spine. Government offices, landmark hotels, and heritage tourism create a unique search profile." },
  { name: "Cantt", link: "/seo-agency-lahore/cantt", insight: "Military cantonment with premium commercial zones. Distinct search audience with high purchasing power and specific service expectations." },
  { name: "Shadman", link: "/seo-agency-lahore/shadman", insight: "Central Lahore commercial and residential mix. Medical, education, and professional services dominate." },
  { name: "Lake City", link: "/seo-agency-lahore/lake-city", insight: "Premium Ring Road gated community. Early-stage commercial development means first-mover SEO positions are still available." },
  { name: "Faisal Town", link: "/seo-agency-lahore/faisal-town", insight: "Established middle-income area with dense residential population. Healthcare, coaching academies, and retail show strong local search volume." },
  { name: "Iqbal Town", link: "/seo-agency-lahore/iqbal-town", insight: "One of Lahore's largest planned neighbourhoods with active commercial corridors. Many local businesses here compete for the exact same searches — your pages need a distinct angle to stand out." },
  { name: "Wapda Town", link: "/seo-agency-lahore/wapda-town", insight: "Planned residential society with growing commercial sector. Local service businesses benefit from the contained, high-search-frequency community audience." },
  { name: "Valencia Town", link: "/seo-agency-lahore/valencia-town", insight: "Premium gated community with high-income captive audience. Early SEO investment here means more clicks for you before competitors catch on." },
  { name: "Cavalry Ground", link: "/seo-agency-lahore/cavalry-ground", insight: "Professional services hub adjacent to Cantt. Legal, financial, and consulting firms benefit from the high-intent professional audience in this corridor." },
  { name: "Sabzazar", link: "/seo-agency-lahore/sabzazar", insight: "Dense residential area in northwest Lahore with growing mobile-first search adoption. Healthcare and education are dominant local verticals." },
  { name: "Samanabad", link: "/seo-agency-lahore/samanabad", insight: "Major residential-commercial zone with significant local search volume across retail, healthcare, and food categories." },
  { name: "Ichhra", link: "/seo-agency-lahore/ichhra", insight: "Traditional market area with distinctive retail and wholesale search patterns. Bilingual SEO critical — Urdu dominates buyer queries here." },
  { name: "Askari", link: "/seo-agency-lahore/askari", insight: "Military housing schemes with premium, security-conscious consumer base. Specific service categories (home maintenance, education, healthcare) perform exceptionally well with targeted local SEO." },
  { name: "Raiwind Road", link: "/seo-agency-lahore/raiwind-road", insight: "Rapidly developing southern corridor with new housing societies and commercial projects creating strong first-mover SEO opportunities." },
  { name: "Mughal Pura", link: "/seo-agency-lahore/mughal-pura", insight: "Historic working-class area with dense population and growing digital adoption. Local service SEO investment here is still early-stage." },
  { name: "Shahdara", link: "/seo-agency-lahore/shahdara", insight: "Trans-Ravi area with independent commercial ecosystem. Businesses here serve a distinct northern Lahore catchment with minimal SEO competition." },
  { name: "Anarkali", link: "/seo-agency-lahore/anarkali", insight: "Lahore's most historic bazaar — fashion, textiles, and street food. Urdu-dominant — buyers here compare prices before deciding. E-commerce and retail SEO here targets buyers who discover online but may purchase in-store." },
];

const lahoreResults = [
  {
    result: "420%",
    metric: "organic traffic growth",
    context: "Logistics company — 'Karachi to Lahore cargo rates' moved from page 5 to position 1 within 6 months",
    name: "Ahmed Raza", role: "CEO, Karachi Logistics Co.",
    rating: 5,
  },
  {
    result: "350%",
    metric: "organic revenue growth",
    context: "E-commerce store — Shopify product page restructuring and schema implementation drove compounding search visibility",
    name: "Zainab Akhtar", role: "Marketing Head, E-commerce Store",
    rating: 5,
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">{Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}</div>
);

/* ─── PAGE ─── */
const SeoAgencyLahore = () => (
  <Layout>
    <SeoHead
      title="SEO Agency Lahore | NG Digital — Punjab's IT, Real Estate & E-commerce SEO"
      description="NG Digital delivers SEO services in Lahore built for Punjab's digital economy: IT companies at Arfa Tower, DHA real estate, MDCAT coaching, and fashion e-commerce. Bilingual strategies, seasonal keyword targeting, free consultation."
      canonical="https://seoexpertinkarachi.com/seo-agency-lahore"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={lahoreServiceSchema} />
    <JsonLd data={lahoreAggRating} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO Agency Lahore">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="section-eyebrow mb-4">NG Digital · Lahore, Punjab</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-5 leading-[1.1]">
                SEO Agency in Lahore
                <span className="block mt-2 text-primary">Built for Punjab's Digital Economy</span>
              </h1>
              <p className="text-lg text-body mb-5">
                An <strong className="text-heading">SEO agency in Lahore</strong> is not the same as an SEO agency in Karachi. Lahore's search market is shaped by a different economy: software exports from Arfa Tower, DHA and Bahria Town real estate with phase-launch demand spikes, MDCAT and CSS coaching academies competing fiercely for enrollment traffic, and fashion e-commerce brands extending Liberty Market nationally. Each of these requires its own keyword architecture, content strategy, and link model.
              </p>
              <p className="text-base text-body mb-5">
                NG Digital builds Lahore SEO campaigns from the city's actual search demand data — not a Karachi template with "Lahore" swapped in. That means separate keyword maps for Gulberg's English-dominant corporate market and Johar Town's Urdu price-comparison searches. It means seasonal content calendars timed to DHA launch announcements and university enrollment windows. It means understanding that "best restaurant Lahore" and "best software house Lahore" are governed by completely different ranking signals.
              </p>
              <p className="text-base text-body mb-8">
                Based in Karachi, serving Punjab since 2014. Over 50 campaigns across Pakistan inform every Lahore-specific decision. Prefer a 1-on-1 expert over an agency? See the <Link to="/" className="text-primary hover:underline">SEO Expert in Karachi</Link> page. For full agency pricing and case studies, see <Link to="/seo-agency-karachi" className="text-primary hover:underline">NG Digital — SEO Agency Karachi</Link>.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Google Certified", "Bilingual SEO (EN + UR)", "Lahore IT Sector", "Real Estate SEO", "4.9★ Rating"].map(t => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Free Lahore SEO Consultation <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="btn-ghost">View Case Studies</Link>
              </div>
            </div>
            <LeadGenForm />
          </div>
        </div>
      </section>

      {/* ══ 2. STATS ══ */}
      <section className="stats-band section-padding-sm" aria-label="Lahore market facts">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {lahoreStats.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">{s.value}</p>
                <p className="text-sm font-semibold text-white/90 mb-1">{s.label}</p>
                <p className="text-xs text-white/50 hidden sm:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. WHAT IS AN SEO AGENCY IN LAHORE — definitional, Lahore-specific ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO agency in Lahore">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Agency in Lahore — and Why Does the City Need a Different Approach?
            </h2>
            <div className="space-y-5 text-body">
              <p>
                An <strong>SEO agency in Lahore</strong> is an organisation that provides systematic search engine optimisation services — technical SEO, semantic content strategy, and link acquisition — specifically calibrated for Punjab's commercial and digital ecosystem. The critical word is "calibrated." A generic SEO agency applies the same playbook regardless of city. A Lahore-specialist agency builds strategy around Lahore's specific search demand patterns, competitive dynamics, and audience behaviour.
              </p>
              <p>
                Consider what distinguishes Lahore's search market from every other Pakistani city. It has <strong>Pakistan's most developed IT sector</strong> outside of a major tech park — Arfa Software Technology Park hosts 300+ companies, NIC Lahore has accelerated dozens of startups, and the DHA tech corridor has produced globally competitive software houses. These companies need specialist SEO: product feature pages, developer documentation, integration guides, and international buyer content. None of that exists in a standard local SEO template.
              </p>
              <p>
                Lahore also has <strong>Pakistan's most complex real estate search market</strong>. DHA Lahore generates massive phase-specific search demand — "DHA Lahore Phase 9 Prism 5 marla price" is a real query with real transactional intent that only a Lahore-focused strategy captures. Bahria Town Lahore's ongoing expansion creates predictable seasonal search spikes. Most SEO agencies target generic "property in Lahore" queries and miss the 80% of real estate search volume that's at the scheme and phase level.
              </p>
              <p>
                And then there is the <strong>bilingual split</strong>: Gulberg's corporate buyers search in English and compare on quality. Anarkali's wholesale buyers search in Urdu and compare on price. Johar Town's middle class blends both depending on the product category. A single keyword list cannot capture all three audiences. NG Digital builds separate keyword maps per language per neighbourhood — which is why Lahore campaigns consistently outperform those built on single-language, single-audience assumptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. LAHORE'S SEARCH MARKET BY SECTOR — the core unique content ══ */}
      <section className="section-padding" aria-label="Lahore's search market by sector">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Search Market Intelligence</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Lahore's Six SEO Verticals — Intent, Language, and What Actually Ranks
            </h2>
            <p className="text-body">
              Lahore's search market is not one market — it is six overlapping markets with different intent profiles, different dominant languages, and different ranking signals. Here is what NG Digital's campaign data shows about each.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {lahoreKeywordSectors.map(sector => (
              <div key={sector.sector} className="metric-card flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-heading text-base">{sector.sector}</h3>
                  <span className="pill text-[10px] shrink-0 ml-2">{sector.language}</span>
                </div>
                <div className="flex gap-2 mb-3 flex-wrap">
                  <span className="text-xs rounded-md bg-primary/8 text-primary px-2 py-0.5 font-medium">{sector.intent}</span>
                  <span className="text-xs rounded-md bg-muted text-subtle px-2 py-0.5">{sector.competition} competition</span>
                </div>
                <div className="mb-3">
                  <p className="text-xs text-subtle mb-1 font-medium uppercase tracking-wide">Example queries</p>
                  <ul className="space-y-1">
                    {sector.exampleQueries.map(q => (
                      <li key={q} className="text-xs text-body font-mono bg-muted rounded px-2 py-1">"{q}"</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto pt-3 border-t border-border">
                  <p className="text-xs text-body leading-relaxed"><strong className="text-heading">Insight: </strong>{sector.insight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. WHY NG DIGITAL FOR LAHORE — specific differentiators ══ */}
      <section className="section-padding surface-sunken" aria-label="Why NG Digital for Lahore SEO">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Why NG Digital</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital Does Differently for Lahore Businesses
            </h2>
            <p className="text-body">Not generic differentiators. The specific things that change outcomes for Lahore campaigns.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {whyLahore.map(item => (
              <div key={item.title} className="metric-card-accent">
                <h3 className="font-semibold text-heading mb-2 text-sm">{item.title}</h3>
                <p className="text-sm text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. 6-STEP LAHORE-SPECIFIC PROCESS ══ */}
      <section className="section-padding" aria-label="SEO process for Lahore">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Methodology</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How NG Digital Runs SEO Campaigns in Lahore
            </h2>
            <p className="text-body">Every Lahore campaign follows a structured 6-step process designed around Punjab's specific competitive dynamics — not a generic checklist.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {lahoreProcess.map(p => (
              <div key={p.step} className="metric-card relative overflow-hidden">
                <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{p.step}</div>
                <span className="text-xs font-mono font-bold text-primary mb-2 block">{p.step}</span>
                <h3 className="font-semibold text-heading mb-2 text-sm">{p.title}</h3>
                <p className="text-sm text-body">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 7. LAHORE NEIGHBOURHOODS — the real local SEO section ══ */}
      <section className="section-padding surface-sunken" aria-label="Local SEO across Lahore neighbourhoods">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Hyperlocal SEO</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO by Lahore Neighbourhood — Each Area Has a Different Strategy
            </h2>
            <p className="text-body">
              Lahore's neighbourhoods are not interchangeable. DHA's search audience, Johar Town's search audience, and Anarkali's search audience have different intent, different languages, and different ranking signals. Here is what each area requires.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lahoreAreas.map(area => (
              <Link key={area.name} to={area.link} className="metric-card group flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <h3 className="font-semibold text-heading group-hover:text-primary transition-colors text-sm">{area.name}</h3>
                </div>
                <p className="text-xs text-body leading-relaxed">{area.insight}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 8. RESULTS ══ */}
      <section className="section-padding" aria-label="Results from NG Digital campaigns">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Proven Results</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital SEO Campaigns Deliver
            </h2>
            <p className="text-body">Numbers from real campaigns, not projections. Every figure below is backed by Google Search Console data available on request.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-8">
            {lahoreResults.map(r => (
              <article key={r.name} className="metric-card">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl font-bold text-primary">{r.result}</span>
                  <span className="text-sm text-body">{r.metric}</span>
                </div>
                <p className="text-xs text-subtle mb-4">{r.context}</p>
                <div className="pt-3 border-t border-border">
                  <Stars n={r.rating} />
                  <p className="font-semibold text-heading text-xs mt-1">{r.name}</p>
                  <p className="text-xs text-subtle">{r.role}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-center text-sm">
            <Link to="/case-studies" className="text-primary font-semibold hover:underline">
              View full case studies with Search Console data →
            </Link>
          </p>
        </div>
      </section>

      {/* ══ 9. SERVICES OFFERED IN LAHORE — contextual, not copy-paste ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO services for Lahore businesses">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Services for Lahore's Specific Business Verticals
            </h2>
            <p className="text-body">Every service below is described in the context of how it applies to Lahore's market — not as a generic capability list.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Search, title: "Technical SEO for Lahore", desc: "Speed and usability optimisation for Lahore's 4G-dominant mobile audience. Site structureture for e-commerce catalogs and real estate listing sites. Structured labels for IT companies, healthcare providers, and educational institutions.", link: "/technical-seo" },
              { icon: Globe, title: "Local SEO — Lahore Neighbourhoods", desc: "GBP optimisation, NAP consistency, and neighbourhood-level landing pages for Gulberg, DHA, Johar Town, Model Town, and all major Lahore areas. Review velocity strategies for healthcare and food verticals.", link: "/local-seo-karachi" },
              { icon: BarChart3, title: "Bilingual On-Page SEO", desc: "Separate keyword targeting for Lahore's English-dominant corporate market (Gulberg, DHA) and Urdu-dominant consumer market (Johar Town, Township, Anarkali). Intent-matched content for each audience.", link: "/on-page-seo" },
              { icon: Layers, title: "IT & SaaS Content Strategy", desc: "A structured library of content for Lahore's software houses and startups. Product feature pages, case study content, integration documentation, and content targeting international buyers in the US and European markets.", link: "/content-strategy-seo" },
              { icon: TrendingUp, title: "E-commerce SEO", desc: "Product page optimisation, seasonal collection SEO, and category architecture for Lahore's fashion and lifestyle e-commerce brands. Structured labels that unlock product image and price display in Google search results.", link: "/ecommerce-seo" },
              { icon: Zap, title: "Link Building — Pakistani Authority", desc: "High-DR backlinks from TechJuice, ProPakistani, Zameen.com editorial, and educational media. Guest posts on authoritative Pakistani publications. Local citation building across Lahore-specific directories. Authority from these placements flows directly to your most important pages.", link: "/off-page-seo" },
              { icon: ShieldCheck, title: "SEO Audits", desc: "100+ checkpoint technical audits specifically benchmarked against Lahore's top-ranking competitors in your vertical — not against a generic checklist. Includes seasonal content gap analysis.", link: "/seo-audit" },
              { icon: FileSearch, title: "Real Estate SEO", desc: "Scheme-specific keyword mapping for DHA Lahore, Bahria Town, and Lake City. Phase-launch content strategy. Area guide pages that rank for property searches by neighbourhood, phase, and plot size.", link: "/real-estate-seo" },
              { icon: Target, title: "AI Search Optimisation", desc: "Optimisation for Google AI Overviews — critical for Lahore's education and healthcare verticals where AI citations increasingly influence patient and student decisions before they ever reach a website.", link: "/ai-search-optimization" },
            ].map(s => (
              <Link key={s.title} to={s.link} className="metric-card group flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm">{s.title}</h3>
                <p className="text-sm text-body flex-1">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 10. FAQ — Lahore-specific only ══ */}
      <section className="section-padding" aria-label="FAQ SEO agency Lahore">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About SEO in Lahore's Market
            </h2>
            <p className="text-body">These answers are specific to Lahore's competitive landscape — not generic SEO FAQ content.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqSchema.mainEntity.map((f: any, i: number) => (
              <details key={f.name} className="faq-item" open={i === 0}>
                <summary className="cursor-pointer font-semibold text-heading list-none flex items-center justify-between px-5 py-4 text-sm">
                  {f.name}
                  <span className="ml-4 text-primary text-xl shrink-0">+</span>
                </summary>
                <div className="px-5 pb-4">
                  <p className="text-sm text-body leading-relaxed">{f.acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 11. CROSS-LINKS — internal authority pass ══ */}
      <section className="section-padding surface-sunken" aria-label="NG Digital SEO services Pakistan">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">NG Digital Across Pakistan</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">Also Serving These Markets</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full agency HQ" },
                { label: "SEO Agency Islamabad", href: "/seo-agency-islamabad", sub: "Corporate & IT sector" },
                { label: "SEO Agency Rawalpindi", href: "/seo-agency-rawalpindi", sub: "Twin-city bilingual" },
                { label: "SEO Expert Karachi", href: "/", sub: "1-on-1 expert option" },
              ].map(l => (
                <Link key={l.label} to={l.href} className="metric-card text-center group">
                  <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                  <p className="text-xs text-subtle">{l.sub}</p>
                </Link>
              ))}
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-center">
              <p className="text-sm text-body">
                <strong className="text-heading">Need full pricing, packages, and case studies?</strong>{" "}
                Everything is on the main{" "}
                <Link to="/seo-agency-karachi" className="text-primary font-semibold hover:underline">NG Digital agency page →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Ready to Build Lahore Search Dominance?" />
    </main>
  </Layout>
);

export default SeoAgencyLahore;
