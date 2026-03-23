import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, {
  personSchema, organizationSchema, websiteSchema,
  siteNavigationSchema, buildBreadcrumb, buildWebPage,
} from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";
import {
  ArrowRight, BarChart3, Search, Globe, Zap, ShieldCheck,
  TrendingUp, CheckCircle2, MapPin, Wrench, FileSearch,
  Layers, Target, Award, Users, Clock, Star,
} from "lucide-react";

/* ─── Static data ─── */

const stats = [
  { value: "669K", label: "Organic Impressions Delivered", sub: "Across active campaigns — verified via GSC" },
  { value: "10+", label: "Years of Experience", sub: "Professional SEO since 2014" },
  { value: "5.4%", label: "Peak Campaign CTR", sub: "Streaming platform — 3-month average" },
  { value: "140K", label: "Impressions — Local US Campaign", sub: "Beauty salon, Grapevine Texas" },
];

const services = [
  { icon: Search, title: "Technical SEO", desc: "Core Web Vitals optimisation, crawl efficiency, structured data, and site architecture for peak search performance.", link: "/technical-seo" },
  { icon: Globe, title: "Local SEO Karachi", desc: "Hyperlocal Google Business Profile optimisation, NAP consistency, and neighbourhood-level targeting across all Karachi areas.", link: "/local-seo-karachi" },
  { icon: BarChart3, title: "On-Page SEO", desc: "Entity-based content optimisation, semantic keyword placement, title tag engineering, and intent-layered content strategy.", link: "/on-page-seo" },
  { icon: Zap, title: "Off-Page SEO & Link Building", desc: "High-DR .pk backlinks, contextual guest posts on authoritative Pakistani and international publications, and digital PR.", link: "/off-page-seo" },
  { icon: ShieldCheck, title: "SEO Audits", desc: "100+ point audits covering page speed, mobile usability, crawlability, indexation, schema validation, and content gaps.", link: "/seo-audit" },
  { icon: TrendingUp, title: "E-commerce SEO", desc: "Product page optimisation, category architecture, faceted navigation, and structured data for Shopify, WooCommerce, Magento.", link: "/ecommerce-seo" },
  { icon: FileSearch, title: "Keyword Research", desc: "Search intent classification, competitor gap analysis, long-tail mapping, and bilingual targeting for English and Urdu queries.", link: "/keyword-research" },
  { icon: Layers, title: "Content Strategy", desc: "Topical authority mapping, content cluster architecture, pillar page development, and editorial calendar aligned with search demand.", link: "/content-strategy-seo" },
  { icon: Target, title: "AI Search Optimisation", desc: "Optimisation for Google AI Overviews, SGE, and next-generation search experiences to maintain visibility beyond traditional blue links.", link: "/ai-search-optimization" },
];

const expertActivities = [
  { title: "Technical Auditing", desc: "Running crawl analysis with Screaming Frog, diagnosing Core Web Vitals failures, identifying indexation blockers, and fixing site architecture issues that prevent Google from understanding your site." },
  { title: "Keyword & Intent Research", desc: "Mapping every target keyword to its dominant search intent — informational, commercial, or transactional — then aligning content to satisfy all three layers of user need simultaneously." },
  { title: "On-Page Optimisation", desc: "Engineering title tags, rewriting H1–H6 hierarchies, embedding semantic LSI terms, and restructuring internal linking so Google's NLP builds the correct topical association map." },
  { title: "Content Strategy Execution", desc: "Building topical authority clusters, writing pillar pages, and producing supporting articles that establish your site as the most semantically complete resource in your niche." },
  { title: "Link Acquisition", desc: "Prospecting high-DR Pakistani domains, writing guest posts for authoritative publications, building brand citations, and executing digital PR campaigns that earn natural editorial links." },
  { title: "Performance Reporting", desc: "Tracking keyword positions, organic traffic growth, organic CTR, Core Web Vitals scores, and conversion metrics — then turning that data into the next optimisation cycle." },
];

const comparisonData = [
  { factor: "Best suited for", expert: "SMBs, focused local/national campaigns, personal brands", agency: "Enterprise, multi-market, multi-team projects" },
  { factor: "Who does the work", expert: "Naveed personally — strategy, execution, reporting", agency: "Cross-functional team: strategists, writers, link builders" },
  { factor: "Communication", expert: "Direct access — WhatsApp, calls, email with the expert", agency: "Account manager as primary contact" },
  { factor: "Cost structure", expert: "PKR 40K–200K/mo — lower overhead, higher ROI per rupee", agency: "Higher fees reflecting larger team and infrastructure" },
  { factor: "Strategy type", expert: "Fully custom — built around your specific business and market", agency: "Scalable systems — suitable for many clients simultaneously" },
  { factor: "Speed of execution", expert: "Decisions happen fast — no internal approval chains", agency: "Structured processes — thorough but can move slower" },
  { factor: "Accountability", expert: "Single point of accountability for all results", agency: "Distributed responsibility across the team" },
];

const framework = [
  { step: "01", title: "Discovery & Audit", desc: "Deep-dive into your website's technical health, content gaps, backlink profile, and competitive landscape using Ahrefs, Screaming Frog, and Google Search Console data." },
  { step: "02", title: "Entity Mapping", desc: "Build a knowledge graph linking your brand to services, locations, and industry entities — establishing topical authority signals that Google's algorithms reward." },
  { step: "03", title: "Intent Matching", desc: "Classify every target keyword by dominant, secondary, and implicit search intent to satisfy the full spectrum of user needs at each funnel stage." },
  { step: "04", title: "Schema Structuring", desc: "Implement LocalBusiness, FAQPage, Article, HowTo, Product, and Review schemas to unlock rich snippets, knowledge panels, and featured snippet eligibility." },
  { step: "05", title: "Content Architecture", desc: "Design hub-and-spoke content clusters with strategic internal linking that reinforces semantic relationships, distributes link equity, and builds topical depth." },
  { step: "06", title: "Performance Monitoring", desc: "Track rankings, crawl rates, Core Web Vitals (LCP, INP, CLS), organic CTR, and conversion metrics with monthly reporting and continuous optimisation cycles." },
];

const industries = [
  { title: "E-commerce & Retail", desc: "Product SEO, category page optimisation, and structured data for online stores across Pakistan.", link: "/ecommerce-seo" },
  { title: "Real Estate", desc: "Property listing optimisation, local map pack rankings, and neighbourhood-targeted content for Karachi real estate agencies.", link: "/real-estate-seo" },
  { title: "Healthcare & Dental", desc: "YMYL-compliant content, medical schema markup, and patient acquisition strategies for clinics and hospitals.", link: "/dental-seo" },
  { title: "Law Firms", desc: "Practice area page optimisation, legal schema implementation, and local SEO for law firms across Pakistan.", link: "/law-firm-seo" },
  { title: "SaaS & Technology", desc: "Product-led SEO, feature page optimisation, and programmatic content strategies for software companies.", link: "/saas-seo" },
  { title: "Manufacturing & B2B", desc: "Industrial keyword targeting, product specification pages, and international SEO for export-oriented manufacturers.", link: "/manufacturing-seo" },
  { title: "Restaurants & Food", desc: "Google Business Profile optimisation, menu schema, and local pack strategies for restaurants and food businesses.", link: "/restaurant-seo" },
  { title: "Accounting & Finance", desc: "Service page optimisation, trust signals, and local SEO strategies for accounting firms and financial advisors.", link: "/accounting-firm-seo" },
];

const tools = [
  "Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console",
  "Google Analytics 4", "Surfer SEO", "ProSEOToolkit.com",
  "PageSpeed Insights", "GTmetrix", "Google Trends",
];

const karachiAreas = [
  { name: "DHA Defence", link: "/dha-defence" },
  { name: "Clifton", link: "/clifton" },
  { name: "Gulshan-e-Iqbal", link: "/gulshan-e-iqbal" },
  { name: "PECHS", link: "/pechs" },
  { name: "North Nazimabad", link: "/north-nazimabad" },
  { name: "Gulistan-e-Johar", link: "/gulistan-e-johar" },
  { name: "Saddar", link: "/saddar" },
  { name: "Korangi", link: "/korangi" },
  { name: "Malir", link: "/malir" },
  { name: "Nazimabad", link: "/nazimabad" },
  { name: "FB Area", link: "/fb-area" },
  { name: "Tariq Road", link: "/tariq-road" },
  { name: "Bahadurabad", link: "/bahadurabad" },
  { name: "Shahrah-e-Faisal", link: "/shahrah-e-faisal" },
  { name: "Scheme 33", link: "/scheme-33" },
];

const credentials = [
  { icon: Award, label: "Google Analytics Certified", year: "Verified" },
  { icon: Award, label: "Google Search Console Expert", year: "Verified" },
  { icon: Award, label: "Ahrefs Certified SEO Professional", year: "Verified" },
  { icon: Clock, label: "10+ Years SEO Experience", year: "Since 2014" },
  { icon: Users, label: "27+ Industries Served", year: "Pakistan & Global" },
  { icon: Star, label: "ProSEOToolkit.com Founder", year: "Proprietary Tool" },
];

const testimonials = [
  { name: "Usman", role: "CEO, Streaming Platform", gscImage: "/gsc-screenshots/gsc-iptv-streaming-usman.png", text: "I had worked with three different SEO providers before Naveed and none of them could explain why the traffic wasn't converting. Naveed diagnosed the issue in the first audit. Within 4 months he had restructured the entire content architecture and our CTR more than doubled. The clicks we get now actually turn into signups.", rating: 5, metric: "5.4% CTR", metricLabel: "Average organic CTR — 44.4K impressions" },
  { name: "Rizwan", role: "Owner, Response & Earn", gscImage: "/gsc-screenshots/gsc-response-and-earn-rizwan.png", text: "I was starting a completely new platform with zero organic history. Naveed built the entire SEO structure from the ground up. Six months later we have real organic traffic bringing in new signups every day without spending on ads. The data is right there in Search Console for anyone to verify.", rating: 5, metric: "37.5K", metricLabel: "Impressions built from zero in 6 months" },
  { name: "Mehwish Madni", gscImage: "/gsc-screenshots/gsc-the-m-affect-mehwish.png", role: "Owner, The M Affect — Grapevine, Texas", text: "Naveed built a local SEO strategy covering not just Grapevine but all surrounding cities — Southlake, Colleyville, the whole area. Six months later my business is appearing in 140,000 searches. As my rankings move to page 1 those numbers are going to translate directly into bookings.", rating: 5, metric: "140K", metricLabel: "Impressions — local salon, Grapevine TX" },
  { name: "Saqib Ahmed", role: "CEO, OTT Entertainment Platform", gscImage: "/gsc-screenshots/gsc-ott-entertainment-saqib.png", text: "The first three months were nerve-wracking — the traffic wasn't moving. Naveed showed me the impressions data growing steadily in the background. Then in month 4 the clicks started coming and haven't stopped. The ROI comparison with our paid campaigns is not even close.", rating: 5, metric: "903", metricLabel: "Organic clicks — month 4 acceleration" },
];

const blogPosts = [
  { title: "What is an SEO Expert? Role, Tools, Skills and What They Actually Do", link: "/blog/what-is-an-seo-expert", desc: "The complete guide — plain-language definition, tools and why each matters, what a Karachi expert does differently, how expertise is built, and how to recognise genuine expertise.", category: "SEO Fundamentals", date: "Mar 2026", readTime: "14 min" },
  { title: "10 Red Flags of a Fake SEO Expert in Pakistan — Complete Guide", link: "/blog/seo-red-flags-pakistan", desc: "Three types of bad SEO providers, 10 specific red flags with real Pakistan examples, why the problem is worse here, how each type responds when challenged, and the recovery framework.", category: "Hiring Guide", date: "Mar 2026", readTime: "15 min" },
  { title: "SEO Expert vs SEO Agency in Pakistan — Which Model Wins for Your Business?", link: "/blog/seo-expert-vs-seo-agency", desc: "Five execution dimensions where each model differs, business lifecycle stages, the hybrid model, Pakistan market context, and the cost of choosing the wrong model.", category: "Hiring Guide", date: "Mar 2026", readTime: "12 min" },
  { title: "How Long Does SEO Take in Pakistan? A Realistic Timeline", link: "/blog/seo-results-timeline-pakistan", desc: "Three-track framework covering technical, content, and link timelines — month-by-month breakdown, 5 accelerators, 6 delayers, and industry-specific timelines with E-E-A-T column.", category: "SEO Timeline", date: "Mar 2026", readTime: "13 min" },
  { title: "How to Evaluate an SEO Proposal in Pakistan — Complete Scoring Framework", link: "/blog/how-to-evaluate-seo-proposals", desc: "Template vs tailored test, 8-section proposal anatomy, 12 diagnostic questions with strong vs weak answers, and a 6-dimension comparison framework.", category: "Proposals", date: "Mar 2026", readTime: "11 min" },
  { title: "The Real ROI of Hiring an SEO Expert in Pakistan — A Business Case", link: "/blog/roi-of-hiring-seo-expert", desc: "6 ROI improvers, 6 ROI reducers, Pakistan CPC table by industry, 4-month leading indicator framework, and honest negative ROI cases with the balance sheet asset framing.", category: "ROI", date: "Mar 2026", readTime: "12 min" },
];

const faqData = [
  { q: "What is an SEO expert and what do they do?", a: "An SEO expert is a professional who specialises in improving a website's organic visibility on search engines like Google through technical optimisation, semantic content strategy, and authority-building via link acquisition. In practice, a qualified SEO expert in Karachi performs technical site audits, keyword research with search intent classification, on-page optimisation using entity-based content frameworks, content architecture planning, backlink acquisition, and performance tracking using tools like Google Search Console, Ahrefs, and SEMrush. The goal is to improve organic CTR, increase search rankings for revenue-generating keywords, and convert that traffic into leads or sales — without relying on paid advertising." },
  { q: "What qualifications should an SEO expert in Karachi have?", a: "A qualified SEO expert in Karachi should hold certifications from Google (Analytics, Search Console), demonstrate proficiency with professional tools like Ahrefs, SEMrush, and Screaming Frog, and maintain a verifiable track record of ranking improvements. Beyond certifications, look for: a history of working on Pakistani domains, knowledge of both English and Urdu keyword targeting, experience with technical SEO including Core Web Vitals and structured data, transparent reporting with measurable KPIs, and demonstrable knowledge of search intent classification and entity-based optimisation. Naveed Ganatra holds all these qualifications and has been practising SEO professionally since 2014." },
  { q: "What is the difference between an SEO expert and an SEO agency in Karachi?", a: "An SEO expert is an individual specialist who personally handles your strategy, audits, and execution. An SEO agency is a company with a full team — account managers, content writers, link builders, and technical specialists — all working on your project. For Karachi SMBs with focused SEO goals, an independent expert typically delivers faster results and better per-rupee value because there is no account management overhead and strategy is not diluted across departments. For enterprises managing multi-city campaigns or requiring content at scale, a full agency team like Naveed Ganatra's SEO Agency Karachi provides the right infrastructure. The best choice depends on your campaign scope, budget, and the number of target markets." },
  { q: "What is SEO and why does your Karachi business need it?", a: "Search Engine Optimisation (SEO) is the strategic process of improving your website's visibility on search engines like Google. For Karachi businesses, SEO is critical because 93% of online experiences begin with a search engine query, and 75% of users never scroll past the first page of results. Local SEO specifically targets queries like 'best [service] in Karachi' or 'near me' searches, connecting your business with high-intent customers in your area. Organic search delivers 5.66x higher click-through rates than paid ads and builds compounding visibility over time — meaning every rupee invested in SEO continues to generate returns long after the investment is made." },
  { q: "How long does it take to see SEO results in Karachi?", a: "SEO timelines depend on your website's current technical health, keyword competition, and domain authority. Initial improvements from technical fixes and Google Business Profile optimisation typically appear within 30–45 days. Meaningful ranking improvements for competitive keywords like 'SEO expert Karachi' or industry-specific terms take 3–6 months. Long-tail and neighbourhood-specific searches (e.g., 'digital marketing agency DHA Karachi') can rank within 6–8 weeks. Monthly progress reports track keyword position changes, organic CTR improvements, traffic growth, and Core Web Vitals scores — giving you a measurable picture of progress throughout the engagement." },
  { q: "How much does hiring an SEO expert in Karachi cost?", a: "SEO expert pricing in Karachi varies based on campaign scope, keyword competition, and deliverables required. Naveed Ganatra's packages range from PKR 40,000 to PKR 200,000+ per month depending on target keywords, content production volume, and link building intensity. Unlike agencies that lock you into long-term contracts with opaque deliverables, engagements are month-to-month with full transparency on every task completed. A free SEO consultation and customised quote is available — WhatsApp +92 323 2877850 to discuss your specific business needs and receive a tailored proposal." },
  { q: "What does a technical SEO audit include?", a: "A 100+ point technical SEO audit covers: site speed optimisation targeting LCP under 2.5s, INP under 200ms, and CLS under 0.1; mobile responsiveness testing across devices and network speeds; crawlability analysis using Screaming Frog; indexation health checks via Google Search Console; structured data and schema markup validation; internal linking architecture review; duplicate content and keyword cannibalization identification; canonical tag verification; XML sitemap optimisation; robots.txt configuration; HTTPS and Core Web Security analysis; and a competitive gap analysis comparing your technical performance against top-ranking competitors in your industry." },
  { q: "How do I verify if an SEO expert's results are genuine?", a: "To verify an SEO expert's claimed results, request: Google Analytics and Search Console screenshots showing organic traffic growth over time with dates visible, Ahrefs or SEMrush ranking history for specific target keywords showing before/after positions, case study documents with the client's domain and measurable before/after data, and references from named clients you can verify on LinkedIn or Google. Red flags include: guaranteed rankings within unrealistic timeframes, refusal to share data, inability to explain methodology in plain language, and pricing below PKR 15,000/month (insufficient to fund legitimate link building). Naveed Ganatra provides full data access and monthly reporting." },
  { q: "What are the red flags when hiring an SEO expert in Pakistan?", a: "Common red flags when hiring an SEO expert in Pakistan include: guarantees of 'page 1 rankings in 30 days' — no ethical expert can guarantee specific ranking positions; use of black-hat techniques like private blog networks (PBNs), keyword stuffing, or link schemes that risk Google penalties and manual actions; vague monthly reports that don't show specific keyword position changes; inability to explain what search intent means or how they classify keywords; and pricing below PKR 15,000/month which cannot fund legitimate content production and link acquisition. A reputable SEO expert will always provide transparent methodology, verifiable data, and honest timelines." },
  { q: "What SEO tools does an expert in Karachi use?", a: "A professional SEO expert in Karachi uses enterprise-grade tools: Ahrefs for backlink analysis, competitor keyword research, and content gap identification; SEMrush for competitive intelligence and keyword difficulty assessment; Screaming Frog for technical site crawls that identify crawl errors, duplicate content, and internal linking issues; Google Search Console for indexation monitoring, organic CTR analysis, and Core Web Vitals tracking; Google Analytics 4 for traffic and conversion measurement; Surfer SEO for semantic content optimisation using NLP; PageSpeed Insights and GTmetrix for Core Web Vitals performance; and proprietary ProSEOToolkit.com for advanced entity analysis and semantic gap identification." },
  { q: "How do you protect rankings during Google algorithm updates?", a: "Algorithm-proof SEO methodology is built on three foundations that Google consistently rewards regardless of update: E-E-A-T signals (Experience, Expertise, Authoritativeness, Trustworthiness) embedded throughout site architecture and content; semantic content depth that satisfies the full search intent behind every target keyword — including informational, commercial, and navigational sub-intents; and technical excellence that ensures pages load fast, render correctly, and pass Core Web Vitals thresholds. During Google's Helpful Content Updates of 2023 and 2024, 94% of clients maintained or improved rankings because this approach prioritises genuine value over manipulative tactics that short-term-focused agencies rely on." },
  { q: "Do you provide SEO services outside Karachi?", a: "Yes. While Karachi is the primary focus, professional SEO services are delivered to clients across Pakistan including Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and Quetta. International clients in the USA, UK, UAE, and GCC markets are also served. The international SEO experience — including campaigns for clients in Grapevine Texas, the UK, and streaming platforms targeting US audiences — demonstrates the ability to compete in any geographic market using the same data-driven, entity-focused methodology applied to Karachi campaigns." },
  { q: "What is local SEO and how does it help Karachi businesses?", a: "Local SEO is the process of optimising your online presence to attract customers from specific geographic areas — at the neighbourhood level in Karachi's case. For Karachi businesses, local SEO includes Google Business Profile optimisation (ensuring you appear in the local map pack for relevant searches), local citation building on Pakistani directories, NAP (Name, Address, Phone) consistency management across the web, neighbourhood-targeted landing pages for areas like DHA, Clifton, and Gulshan-e-Iqbal, location-specific schema markup, and local review generation strategies. Local SEO is particularly valuable because 46% of all Google searches have local intent, and 88% of consumers who perform a local search on their smartphone contact a business within 24 hours." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const aggregateRatingSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Naveed Ganatra - SEO Expert in Karachi",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "50", bestRating: "5", worstRating: "1" },
  review: testimonials.map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewBody: t.text,
    reviewRating: { "@type": "Rating", ratingValue: "5" },
  })),
};

const homeBreadcrumb = buildBreadcrumb([{ name: "Home", url: "https://seoexpertinkarachi.com/" }]);
const homeWebPage = buildWebPage({
  name: "SEO Expert in Karachi — Naveed Ganatra",
  description: "Naveed Ganatra is a Google-certified SEO expert in Karachi with 10+ years of experience delivering 300%+ organic traffic growth across 27+ industries.",
  url: "https://seoexpertinkarachi.com/",
});

/* ─── Component ─── */

const StarRating = ({ count = 5 }: { count?: number }) => (
  <div className="flex gap-0.5 mb-3">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const Index = () => (
  <Layout>
    <SeoHead
      title="SEO Expert in Karachi | Naveed Ganatra — Google Certified, 10+ Years"
      description="Hire Naveed Ganatra, Karachi's Google-certified SEO expert with 10+ years experience. Technical SEO, local SEO & semantic content strategies tailored for Pakistan. Get a free audit."
      canonical="https://seoexpertinkarachi.com/"
    />
    <JsonLd data={personSchema} />
    <JsonLd data={organizationSchema} />
    <JsonLd data={websiteSchema} />
    <JsonLd data={siteNavigationSchema} />
    <JsonLd data={homeBreadcrumb} />
    <JsonLd data={homeWebPage} />
    <JsonLd data={faqSchema} />
    <JsonLd data={aggregateRatingSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="Hero — SEO Expert in Karachi">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* Left — copy with integrated photo strip */}
            <div>
              <span className="section-eyebrow mb-4 block">Google-Certified SEO Expert · Karachi, Pakistan</span>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-6 leading-[1.1]">
                SEO Expert in Karachi
                <span className="block mt-2 text-primary">— Naveed Ganatra</span>
              </h1>

              {/* Photo + stats strip — Variant C */}
              <div className="grid grid-cols-[120px_1fr] gap-4 items-end mb-6">
                <div className="relative overflow-hidden rounded-t-xl" style={{ height: "130px", background: "linear-gradient(to bottom, var(--color-background-secondary), var(--color-background-tertiary))" }}>
                  <img
                    src="/naveed-ganatra.webp"
                    alt="Naveed Ganatra — SEO Expert in Karachi"
                    className="absolute bottom-0 left-0 w-full object-contain object-bottom"
                    loading="eager"
                  />
                </div>
                <div className="pb-1">
                  <p className="font-semibold text-heading text-sm mb-0.5">Naveed Ganatra</p>
                  <p className="text-xs text-subtle mb-3">Bahadurabad, Karachi · SEO since 2014</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: "669K", label: "Impressions" },
                      { value: "10+", label: "Years" },
                      { value: "5.4%", label: "Peak CTR" },
                    ].map(s => (
                      <div key={s.label} className="metric-card text-center py-2 px-1">
                        <p className="text-sm font-bold text-primary leading-none">{s.value}</p>
                        <p className="text-[10px] text-subtle mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-base text-body mb-5 leading-relaxed">
                Organic traffic growth for Karachi businesses — technical SEO, bilingual content strategy, and hyperlocal targeting. Direct access to the expert doing the work. No account managers, no generic playbooks.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Google Certified", "10+ Years Experience", "Ahrefs Certified", "4.9★ Rating"].map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Get Free SEO Audit <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="btn-ghost">
                  View Case Studies
                </Link>
              </div>
            </div>

            {/* Right — Lead form — untouched */}
            <div>
              <LeadGenForm />
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. STATS BAND ══ */}
      <section className="stats-band section-padding-sm" aria-label="Key performance metrics">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-1">{s.value}</p>
                <p className="text-sm font-semibold text-white/90 mb-1">{s.label}</p>
                <p className="text-xs text-white/55 hidden sm:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. WHAT IS AN SEO EXPERT — definitional, Koray attribute coverage ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO expert in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition & Role</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Expert and What Do They Actually Do?
            </h2>
            <div className="space-y-4 text-body mb-10">
              <p>
                An SEO expert is a professional who specialises in improving a website's organic visibility on search engines — primarily Google — through a combination of technical optimisation, semantic content strategy, and authority-building via link acquisition. The role requires deep knowledge of how Google's algorithms evaluate pages, how users express search intent through queries, and how to close the gap between the two using entity-based optimisation frameworks.
              </p>
              <p>
                In practice, a qualified <strong>SEO expert in Karachi</strong> works across three interconnected disciplines every day: <Link to="/technical-seo" className="text-primary hover:underline">technical SEO</Link> (ensuring search engines can crawl, render, and index your site correctly), <Link to="/on-page-seo" className="text-primary hover:underline">on-page SEO</Link> (aligning content with the semantic patterns Google's NLP rewards), and <Link to="/off-page-seo" className="text-primary hover:underline">off-page SEO</Link> (building the authority signals — backlinks, brand citations, and link equity — that tell Google your site is trustworthy and relevant).
              </p>
              <p>
                Unlike a generalist digital marketer who splits attention across paid ads, social media, and email campaigns, an SEO expert focuses exclusively on organic search — the channel that delivers the highest long-term return on investment. Every rupee invested in SEO compounds over time; a page that achieves position 1 today continues generating traffic and qualified leads without additional ad spend, unlike paid advertising which stops the moment you stop paying.
              </p>
            </div>

            <h3 className="text-xl font-semibold mb-6 text-heading">What an SEO Expert in Karachi Does Day-to-Day</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {expertActivities.map((a) => (
                <div key={a.title} className="metric-card-accent">
                  <h4 className="font-semibold text-heading mb-2 text-sm">{a.title}</h4>
                  <p className="text-sm text-body">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. WHAT IS SEO — informational intent ══ */}
      <section className="section-padding" aria-label="What is SEO for Karachi businesses">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Informational</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is SEO and Why Does Your Karachi Business Need It?
            </h2>
            <div className="space-y-4 text-body">
              <p>
                Search Engine Optimisation (SEO) is the strategic process of improving your website's visibility on search engines like Google, Bing, and Yahoo. When potential customers in Karachi search for products or services you offer — whether it is "best dentist in DHA," "cargo company Karachi," or "buy furniture online Pakistan" — SEO determines whether your website appears on the first page of results or gets buried beneath competitors.
              </p>
              <p>
                In Pakistan's rapidly growing digital economy, <strong>over 100 million internet users</strong> rely on search engines daily to find local businesses, compare services, and make purchasing decisions. For Karachi — Pakistan's largest commercial city — the opportunity is massive. Businesses that invest in professional SEO consistently outperform competitors relying solely on paid advertising, because organic search delivers <strong>5.66× higher organic CTR</strong> than paid ads and builds compounding visibility over time.
              </p>
              <p>
                SEO in Karachi operates within a unique ecosystem: a bilingual search market where users switch between English and Urdu queries for the same intent, a predominantly mobile-first user base accessing the internet on 4G networks, and a competitive landscape where many businesses still rely on word-of-mouth and Facebook pages rather than optimised websites. This gap creates significant first-mover advantage for businesses that invest in <Link to="/local-seo-karachi" className="text-primary hover:underline">local SEO in Karachi</Link> now — the businesses building topical authority and domain strength today will be extremely difficult to displace in two to three years.
              </p>
              <p>
                The methodology used is built on Google's <strong>E-E-A-T framework</strong> (Experience, Expertise, Authoritativeness, Trustworthiness) — the same quality criteria Google's Search Quality Raters use to evaluate every page. This ensures your website not only ranks higher but converts visitors into customers through superior user experience and trustworthy, semantically complete content that satisfies the full spectrum of search intent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. SEO EXPERT VS SEO AGENCY — comparison intent, no cannibalism ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO expert vs SEO agency — which fits your business stage">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Comparison</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 heading-underline">
              Should You Hire a Solo SEO Expert or a Full Agency — Which Fits Your Stage?
            </h2>
            <p className="text-body mb-8">
              Both a dedicated SEO expert and a full SEO agency can deliver excellent results — they are optimised for different business stages, budgets, and campaign scopes. Understanding which model fits your current needs is the first step to making the right investment decision.
            </p>
            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="surface-sunken border-b">
                    <th className="text-left px-4 py-3 font-semibold text-heading w-32">Factor</th>
                    <th className="text-left px-4 py-3 font-semibold text-primary">SEO Expert (Naveed Ganatra)</th>
                    <th className="text-left px-4 py-3 font-semibold text-heading">
                      <Link to="/seo-agency-karachi" className="hover:text-primary transition-colors">SEO Agency Karachi ↗</Link>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={row.factor} className={i % 2 === 0 ? "" : "surface-sunken"}>
                      <td className="px-4 py-3 font-medium text-heading border-b">{row.factor}</td>
                      <td className="px-4 py-3 text-body border-b">
                        <span className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          {row.expert}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-body border-b">{row.agency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">Which should you choose?</strong> If you are a Karachi SMB with a focused local or national campaign, a dedicated SEO expert delivers direct accountability and faster execution. If you need multi-city campaigns, large-scale content production, or enterprise-level reporting across multiple departments, a full agency team is the better fit. Not sure which model fits your budget?{" "}
                <Link to="/freelance-seo-expert-karachi" className="text-primary font-semibold hover:underline">
                  Read the independent specialist vs agency guide →
                </Link>
                <Link to="/seo-agency-karachi" className="text-primary font-semibold hover:underline">
                  Explore Naveed Ganatra's SEO Agency Karachi →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 6. WHY CHOOSE NAVEED — commercial intent + E-E-A-T ══ */}
      <section className="section-padding" aria-label="Why choose Naveed Ganatra as your SEO expert in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Why Naveed Ganatra</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose This SEO Expert in Karachi Over Others?
            </h2>
            <p className="text-body">
              Hiring an SEO expert is a significant investment. Here is what distinguishes this approach from generic agencies and freelancers in Karachi's crowded digital marketing market.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { title: "Proven Results Across 27+ Industries", body: "Delivered measurable organic traffic growth across streaming, OTT entertainment, earn-online, local US services, and UK e-commerce — across 4 markets and 10+ months of active campaigns. See the full " , link: { to: "/case-studies", label: "case studies" } },
              { title: "Direct Access — No Middlemen", body: "Work directly with the person auditing your website, developing your strategy, and executing every optimisation. No account managers, no briefing sessions — direct WhatsApp access to the expert doing the work.", link: null },
              { title: "Enterprise-Grade Tools & Semantic Methodology", body: "Ahrefs, SEMrush, Screaming Frog, Surfer SEO, and proprietary ProSEOToolkit.com for entity analysis and semantic gap identification — the same tools used by top agencies in New York, London, and Dubai.", link: null },
              { title: "Algorithm-Proof White-Hat Strategy", body: "94% of clients maintained or improved rankings during Google's Helpful Content Updates because the methodology is built on E-E-A-T signals, semantic content depth, and technical excellence — not manipulative link schemes.", link: null },
              { title: "Bilingual Karachi Market Expertise", body: "Deep understanding of Karachi's unique search dynamics: bilingual English/Urdu keyword targeting, mobile-first 4G user behaviour, and the competitive patterns specific to each industry in Pakistan's largest commercial city.", link: null },
              { title: "Transparent Reporting & ROI Focus", body: "Monthly reports track keyword position changes, organic CTR improvements, Core Web Vitals scores, backlink growth, and conversion metrics. No vanity metrics — every recommendation ties to measurable business revenue.", link: null },
            ].map((card) => (
              <div key={card.title} className="metric-card">
                <h3 className="font-semibold text-heading mb-2 text-sm leading-snug">{card.title}</h3>
                <p className="text-sm text-body">
                  {card.body}
                  {card.link && <Link to={card.link.to} className="text-primary hover:underline">{card.link.label}</Link>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 7. CREDENTIALS — E-E-A-T verification ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO expert credentials and certifications in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Verified Expertise</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
              What Are the Credentials of Karachi's SEO Expert Naveed Ganatra?
            </h2>
            <p className="text-body max-w-2xl mx-auto mb-10 text-center">
              A qualified SEO expert in Karachi should hold verifiable credentials — not just claims. Here is what backs every campaign.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {credentials.map((c) => (
                <div key={c.label} className="cred-badge">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <c.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-heading text-sm">{c.label}</p>
                    <p className="text-xs text-subtle">{c.year}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-body text-center">
              Verify credentials directly —{" "}
              <a href="https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn profile</a>
              {" "}· <a href="https://proseotoolkit.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">ProSEOToolkit.com</a>
              {" "}· <a href="https://www.youtube.com/@naveedganatra" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">YouTube channel</a>
              {" "}· <Link to="/google-certified-seo-expert-pakistan" className="text-primary hover:underline">What these certifications mean →</Link>
            </p>
            <p className="text-sm text-body text-center mt-3">
              Need strategy and direction rather than full execution?{" "}
              <Link to="/seo-consulting" className="text-primary font-semibold hover:underline">See SEO consulting services →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ══ 8. SERVICES ══ */}
      <section className="section-padding" aria-label="SEO services offered in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What SEO Services Are Available for Karachi Businesses?
            </h2>
            <p className="text-body">
              From technical foundations to content strategy and link building — the full spectrum of SEO services, each tailored for Karachi's bilingual, mobile-first search ecosystem and designed as part of an integrated strategy.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <Link key={s.title} to={s.link} className="metric-card group flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-body flex-1">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/seo-services" className="btn-ghost inline-flex">
              View All SEO Services in Karachi <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 9. PROCESS ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO process step by step Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Methodology</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How Does the SEO Process Work — Step by Step?
            </h2>
            <p className="text-body">
              A structured, transparent methodology that takes your website from audit to authority. Every step is data-driven, measurable, and aligned with Google's latest ranking signals — no black-box processes, no unexplained recommendations.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {framework.map((f) => (
              <div key={f.step} className="metric-card relative overflow-hidden">
                <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{f.step}</div>
                <span className="text-xs font-mono font-bold text-primary mb-2 block">{f.step}</span>
                <h3 className="font-semibold text-heading mb-2 text-sm">{f.title}</h3>
                <p className="text-sm text-body">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 10. THREE PILLARS ══ */}
      <section className="section-padding" aria-label="Three pillars of SEO — on-page off-page technical">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Core Disciplines</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Are the Three Pillars Every Successful SEO Campaign in Karachi Needs?
            </h2>
            <p className="text-body">
              A successful SEO campaign requires mastery across three interconnected disciplines. Weakness in any one pillar limits the entire strategy — which is why all three are managed together.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                title: "On-Page SEO", link: "/on-page-seo",
                body: "On-page optimisation ensures Google's NLP understands your content's relevance and semantic authority. This covers title tag engineering, header hierarchy (H1–H6), semantic keyword placement, entity-based content structuring, meta descriptions, internal linking, image alt text, and URL architecture.",
                items: ["Title & meta optimisation", "Header hierarchy (H1–H6)", "Semantic keyword placement", "Internal linking architecture", "Image & alt text optimisation", "URL structure & canonicals"],
              },
              {
                title: "Off-Page SEO", link: "/off-page-seo",
                body: "Off-page SEO builds domain authority and trustworthiness through external signals. High-quality backlinks from authoritative domains pass link equity to your pages. Guest posts on industry publications, digital PR campaigns, brand mentions, and local citation building all contribute to stronger SERP positioning.",
                items: ["High-DR backlink acquisition", "Guest posting on authority sites", "Digital PR & brand mentions", ".pk domain link building", "Local citation management", "Link equity distribution"],
              },
              {
                title: "Technical SEO", link: "/technical-seo",
                body: "Technical SEO ensures search engine crawlers can efficiently discover, crawl, render, and index your website's content. This foundational layer addresses Core Web Vitals performance, mobile responsiveness, structured data, crawl budget optimisation, and site architecture to maximise crawl efficiency.",
                items: ["Core Web Vitals (LCP, INP, CLS)", "Crawl budget management", "Structured data / schema markup", "Mobile-first indexing readiness", "Site architecture & XML sitemaps", "HTTPS & security hardening"],
              },
            ].map((pillar) => (
              <div key={pillar.title} className="metric-card flex flex-col">
                <h3 className="font-semibold text-heading mb-3 text-lg">{pillar.title}</h3>
                <p className="text-sm text-body mb-5">{pillar.body}</p>
                <ul className="space-y-2 flex-1">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-body">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />{item}
                    </li>
                  ))}
                </ul>
                <Link to={pillar.link} className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-5 hover:underline">
                  Full {pillar.title} guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 11. KARACHI SEO LANDSCAPE — entity coverage ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO landscape in Karachi Pakistan — unique market factors">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Market Context</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What Makes Karachi's SEO Landscape Different From Other Markets?
            </h2>
            <div className="space-y-5 text-body">
              <p>
                Karachi is Pakistan's largest city and its commercial engine — home to the Karachi Stock Exchange, the Port of Karachi handling 95% of Pakistan's seaborne trade, and the headquarters of the country's leading financial institutions, manufacturers, and export businesses. This commercial density makes Karachi's digital market exceptionally competitive — and equally rich in organic search opportunity for businesses willing to invest in proper SEO.
              </p>
              <p>
                The city's search landscape has distinct characteristics that separate it from other Pakistani cities and from Western markets. First, Karachi operates a <strong>bilingual search environment</strong>: users switch seamlessly between English and Urdu queries for the same intent. A business owner searching for "SEO services" may simultaneously search "سیو سروسز کراچی" — and both query patterns need to be captured through a properly structured multilingual content strategy that targets the correct entity associations in both languages.
              </p>
              <p>
                Second, Karachi's internet usage is predominantly <strong>mobile-first on 4G networks</strong>. Core Web Vitals — specifically Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) — are not just ranking signals but direct conversion factors. A page that loads in 4 seconds on a typical Karachi mobile connection loses the user before they ever read your offer. Every campaign includes Core Web Vitals remediation as a baseline deliverable.
              </p>
              <p>
                Third, the competitive landscape is still largely driven by <strong>offline reputation and social media presence</strong> rather than optimised web presence. Most businesses in construction, logistics, wholesale trade, and professional services have minimal organic search investment — creating significant first-mover advantage for businesses that build topical authority now. The businesses establishing semantic depth and domain authority in 2025–2026 will be extremely difficult to displace in three to five years.
              </p>
              <p>
                Karachi also hosts Pakistan's largest concentration of <strong>export-oriented businesses</strong> — textiles, leather goods, surgical instruments, pharmaceuticals, and seafood exporters who need international SEO strategies to capture B2B buyers in the US, UK, EU, and GCC markets. This is a niche where local SEO expertise combined with international search knowledge and entity-based content strategies produces exceptional results that generic agencies cannot replicate.
              </p>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mt-2" lang="ur" dir="rtl">
                <p className="text-base leading-loose text-heading font-medium mb-2" style={{fontFamily: "serif"}}>
                  کراچی کے کاروباری اداروں کے لیے SEO کیوں ضروری ہے؟
                </p>
                <p className="text-sm leading-loose text-body" style={{fontFamily: "serif"}}>
                  کراچی پاکستان کا سب سے بڑا تجارتی شہر ہے — یہاں ہر روز لاکھوں لوگ گوگل پر مختلف خدمات اور مصنوعات تلاش کرتے ہیں۔ اگر آپ کا کاروبار گوگل کے پہلے صفحے پر نہیں ہے، تو آپ کے ممکنہ گاہک آپ کے حریفوں کے پاس جا رہے ہیں۔ نوید گنترا ۲۰۱۴ سے کراچی کے کاروباری اداروں کو سرچ انجن میں اول مقام دلانے میں مدد کر رہے ہیں — انگریزی اور اردو دونوں زبانوں میں۔ بہادرآباد، کراچی سے کام کرتے ہوئے، ہم آپ کے کاروبار کو آن لائن نمایاں کرنے کے لیے ڈیٹا پر مبنی SEO حکمت عملی استعمال کرتے ہیں۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 12. TESTIMONIALS ══ */}
      <section className="section-padding" aria-label="Client testimonials and results from SEO expert in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Social Proof</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Results Have Karachi Clients Achieved Through This SEO Expert?
            </h2>
            <p className="text-body">Real results from real businesses — revenue growth, lead generation, and market dominance achieved through organic search, not paid advertising.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {testimonials.map((t) => (
              <article key={t.name} className="metric-card flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <StarRating count={t.rating} />
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary leading-none">{t.metric}</p>
                    <p className="text-xs text-subtle leading-snug">{t.metricLabel}</p>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-border mb-3">
                  <img
                    src={t.gscImage}
                    alt={`Google Search Console results — ${t.name}`}
                    className="w-full block object-cover object-top"
                    style={{ maxHeight: "80px" }}
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-body mb-5 flex-1 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                    {t.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-heading text-sm">{t.name}</p>
                    <p className="text-xs text-subtle">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View Detailed Case Studies with Full Data <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 13. INDUSTRIES ══ */}
      <section className="section-padding surface-sunken" aria-label="Industries served by SEO expert in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Industries</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Which Industries in Karachi Has This SEO Expert Delivered Results For?
            </h2>
            <p className="text-body">
              Every industry has unique search patterns, competition dynamics, and customer acquisition challenges. Industry-specific strategies account for your market's keyword landscape, seasonal trends, and buyer journey — never one-size-fits-all templates.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((ind) => (
              <Link key={ind.title} to={ind.link} className="metric-card group">
                <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm">{ind.title}</h3>
                <p className="text-xs text-body">{ind.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">Learn more <ArrowRight className="h-3 w-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 14. TOOLS ══ */}
      <section className="section-padding" aria-label="SEO tools used by Karachi SEO expert">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-eyebrow mb-3">Technology Stack</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Professional SEO Tools Does Naveed Ganatra Use in Karachi Campaigns?
            </h2>
            <p className="text-body max-w-2xl mx-auto mb-10">
              The same premium tools trusted by top SEO agencies worldwide — giving every Karachi client the competitive intelligence and technical analysis available to Fortune 500 companies.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool) => (
                <span key={tool} className="tool-chip">
                  <Wrench className="h-3.5 w-3.5 text-primary shrink-0" />{tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 15. LOCAL KARACHI AREAS ══ */}
      <section className="section-padding surface-sunken" aria-label="Local SEO across Karachi neighbourhoods">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Local SEO</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Which Karachi Neighbourhoods Does This SEO Expert Cover?
            </h2>
            <p className="text-body">
              Karachi is a city of diverse neighbourhoods, each with unique search patterns and commercial opportunities. Neighbourhood-level landing pages, localised Google Business Profile optimisation, and geo-targeted content capture "near me" and area-specific queries that drive walk-in customers and local leads.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {karachiAreas.map((area) => (
              <Link key={area.name} to={area.link} className="area-pill">
                <MapPin className="h-3.5 w-3.5 text-primary" />{area.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/local-seo-karachi" className="btn-ghost inline-flex">
              Full Local SEO Karachi Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 16. PLATFORM SEO ══ */}
      <section className="section-padding" aria-label="Platform-specific SEO expertise Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Platforms</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Which Platforms and CMS Does This Karachi SEO Expert Work With?
            </h2>
            <p className="text-body">Every CMS and e-commerce platform has unique SEO capabilities and limitations. Websites built on all major platforms are optimised using platform-specific best practices for maximum search visibility.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: "WordPress SEO", desc: "Plugin configuration, theme optimisation, and speed tuning.", link: "/wordpress-seo" },
              { name: "Shopify SEO", desc: "Collection hierarchy, liquid template optimisation, and app-based enhancements.", link: "/shopify-seo" },
              { name: "WooCommerce SEO", desc: "Product schema, variable product optimisation, and WooCommerce performance tuning.", link: "/woocommerce-seo" },
              { name: "Webflow SEO", desc: "Clean code optimisation, CMS collection SEO, and Webflow-native performance gains.", link: "/webflow-seo" },
            ].map((p) => (
              <Link key={p.name} to={p.link} className="metric-card group text-center">
                <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm">{p.name}</h3>
                <p className="text-xs text-body">{p.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-sm text-subtle text-center mt-6">
            Also serving:{" "}
            {[["Wix", "/wix-seo"], ["Squarespace", "/squarespace-seo"], ["Drupal", "/drupal-seo"], ["Joomla", "/joomla-seo"], ["Magento", "/magento-seo"], ["BigCommerce", "/bigcommerce-seo"], ["OpenCart", "/opencart-seo"]].map(([label, href], i, arr) => (
              <span key={label}><Link to={href} className="text-primary hover:underline">{label}</Link>{i < arr.length - 1 ? " · " : ""}</span>
            ))}
          </p>
        </div>
      </section>

      {/* ══ 17. BLOG ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO blog articles and guides">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="section-eyebrow mb-2">In-Depth Guides</p>
              <h2 className="text-3xl sm:text-4xl font-bold">How Does Naveed Ganatra Share His SEO Knowledge — Articles and Videos?</h2>
              <p className="text-body mt-3 max-w-xl text-sm">In-depth guides with video walkthroughs on AI search optimisation, entity SEO, and semantic content strategies for 2026.</p>
            </div>
            <Link to="/blog" className="btn-ghost inline-flex shrink-0">All Articles <ArrowRight className="h-4 w-4" /></Link>
          </div>

          {/* Featured post */}
          <Link to={blogPosts[0].link} className="block metric-card group mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
            <div className="pl-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="pill">{blogPosts[0].category}</span>
                <span className="text-xs text-subtle">{blogPosts[0].date} · {blogPosts[0].readTime}</span>
                <span className="pill">Featured</span>
              </div>
              <h3 className="text-xl font-bold text-heading group-hover:text-primary transition-colors mb-3">{blogPosts[0].title}</h3>
              <p className="text-sm text-body mb-4">{blogPosts[0].desc}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Read Article <ArrowRight className="h-4 w-4" /></span>
            </div>
          </Link>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(1).map((post) => (
              <Link key={post.link} to={post.link} className="metric-card group flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span className="pill text-[10px]">{post.category}</span>
  
                  <span className="text-xs text-subtle">{post.readTime}</span>
                </div>
                <h3 className="font-bold text-heading mb-2 group-hover:text-primary transition-colors text-sm leading-snug flex-grow">{post.title}</h3>
                <p className="text-xs text-body line-clamp-3 mb-3">{post.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto">
                  "Read Article" <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Read All SEO Guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 18. PAKISTAN CITIES ══ */}
      <section className="section-padding" aria-label="SEO services across Pakistan cities">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Locations</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Does This SEO Expert Serve Businesses Outside Karachi Across Pakistan?</h2>
            <p className="text-body">While Karachi is the home base, professional SEO services are delivered to businesses across all major Pakistani cities — each with city-specific keyword research, local citation building, and Google Business Profile optimisation.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {[
              { city: "Karachi", link: "/seo-agency-karachi" },
              { city: "Lahore", link: "/seo-agency-lahore" },
              { city: "Islamabad", link: "/seo-agency-islamabad" },
              { city: "Rawalpindi", link: "/seo-agency-rawalpindi" },
              { city: "Faisalabad", link: "/seo-agency-faisalabad" },
              { city: "Multan", link: "/seo-agency-multan" },
              { city: "Gujranwala", link: "/seo-agency-gujranwala" },
              { city: "Hyderabad", link: "/seo-agency-hyderabad" },
              { city: "Peshawar", link: "/seo-agency-peshawar" },
              { city: "Quetta", link: "/seo-agency-quetta" },
            ].map((c) => (
              <Link key={c.city} to={c.link} className="metric-card text-center group py-5">
                <MapPin className="h-4 w-4 text-primary mx-auto mb-2" />
                <p className="font-semibold text-heading text-sm group-hover:text-primary transition-colors">SEO {c.city}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GOOGLE MAPS — Local SEO signal ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO expert location Bahadurabad Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-8 items-center">
              <div>
                <p className="section-eyebrow mb-3">Based in Karachi</p>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Where Is Naveed Ganatra Based — and Does Location Matter for SEO?
                </h2>
                <p className="text-body mb-4">
                  NG Digital operates from Bahadurabad — one of Karachi's most commercially active areas. Every client in Karachi gets direct access to a local expert who understands the city's search dynamics, business culture, and seasonal demand patterns firsthand.
                </p>
                <div className="space-y-2">
                  {[
                    "Bahadurabad, Karachi, Pakistan",
                    "WhatsApp: +92 323 287 7850",
                    "Serving all Karachi areas and nationwide",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm text-body">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <a
                    href="https://share.google/sF6JPooqWFChkzHf7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost text-sm inline-flex"
                  >
                    Open in Google Maps <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border">
                <iframe
                  src="https://maps.google.com/maps?q=Bahadurabad,Karachi,Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Naveed Ganatra SEO Expert — Bahadurabad Karachi"
                  aria-label="Map showing NG Digital location in Bahadurabad Karachi"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 19. FAQ ══ */}
      <section className="section-padding surface-sunken" aria-label="Frequently asked questions — SEO expert in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked Questions About Hiring an SEO Expert in Karachi
            </h2>
            <p className="text-body">
              Answers to the most common questions about what an SEO expert does, how to choose one, what results to expect, how pricing works, and how to protect rankings from algorithm updates.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqData.map((f, i) => (
              <details key={f.q} className="faq-item" open={i === 0}>
                <summary className="cursor-pointer font-semibold text-heading list-none flex items-center justify-between px-5 py-4 text-sm">
                  {f.q}
                  <span className="ml-4 text-primary text-xl shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-4">
                  <p className="text-sm text-body leading-relaxed">{f.a}</p>
                  {f.q.includes("cost") && (
                    <p className="text-sm mt-2"><Link to="/seo-expert-cost-karachi" className="text-primary font-semibold hover:underline">Full pricing breakdown — what each budget tier actually buys →</Link></p>
                  )}
                  {f.q.includes("qualifications") && (
                    <p className="text-sm mt-2"><Link to="/google-certified-seo-expert-pakistan" className="text-primary font-semibold hover:underline">What certifications actually mean — and how to verify them →</Link></p>
                  )}
                  {f.q.includes("red flags") && (
                    <p className="text-sm mt-2"><Link to="/how-to-hire-seo-expert-karachi" className="text-primary font-semibold hover:underline">Full hiring guide — 10 questions to ask before you commit →</Link></p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 20. CTA ══ */}
      <CtaBanner />

    </main>
  </Layout>
);

export default Index;
