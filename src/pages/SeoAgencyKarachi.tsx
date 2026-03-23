import { Link } from "react-router-dom";
import {
  ArrowRight, Search, Globe, BarChart3, Zap, ShieldCheck, TrendingUp,
  FileSearch, Layers, Target, CheckCircle2, Wrench, MapPin,
  Users, Clock, Award, Star, AlertTriangle, DollarSign,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { organizationSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Agency Karachi", url: "https://seoexpertinkarachi.com/seo-agency-karachi" },
]);

const webPage = buildWebPage({
  name: "SEO Agency Karachi — NG Digital",
  description: "NG Digital in Karachi delivers 350%+ organic traffic growth through semantic SEO, technical optimisation, and full-service link building. Free consultation available.",
  url: "https://seoexpertinkarachi.com/seo-agency-karachi",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Agency Karachi",
  description: "Full-service SEO agency in Karachi delivering technical optimisation, semantic content strategy, link building, and local SEO for measurable organic growth across all industries.",
  provider: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com" },
  areaServed: { "@type": "City", name: "Karachi", containedInPlace: { "@type": "Country", name: "Pakistan" } },
  serviceType: "Search Engine Optimization",
  offers: {
    "@type": "Offer",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "PKR", price: "50000", description: "Starting from PKR 50,000/month" },
  },
};

const agencyReviews = [
  { name: "Ahmed Raza", role: "CEO, Karachi Logistics Co.", text: "420% organic traffic growth in 6 months. 'Karachi to Lahore cargo rates' went from page 5 to position 1.", rating: 5 },
  { name: "Dr. Sarah Mirza", role: "Director, Beverly Hills Dental Clinic", text: "Ranked #1 for 'Beverly Hills dental implants' within 7 months. Patient inquiries from Google up 280%.", rating: 5 },
  { name: "Farhan Khalid", role: "Founder, Pharma Export Co.", text: "18 first-page rankings generated 17 international inquiries at $28,000 average order value.", rating: 5 },
  { name: "Zainab Akhtar", role: "Marketing Head, E-commerce Store", text: "Shopify organic revenue grew 350% after product page restructuring and schema implementation.", rating: 5 },
];

const aggregateRatingSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NG Digital Karachi",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "50", bestRating: "5", worstRating: "1" },
  review: agencyReviews.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewBody: r.text,
    reviewRating: { "@type": "Rating", ratingValue: "5" },
  })),
};

const faqData = [
  { q: "What is an SEO agency and what does it do?", a: "An SEO agency is an organisation that provides systematic search engine optimisation services — spanning technical SEO, content strategy, link acquisition, and local SEO — to help client businesses rank higher on Google and other search engines. A professional SEO agency in Karachi manages the full organic search channel on behalf of the client: auditing the existing website, developing a tailored keyword and content strategy, implementing technical improvements, acquiring authoritative backlinks, and providing monthly reporting on organic traffic growth, keyword position changes, and conversion metrics. Unlike freelancers who may specialise in one area, a full-service SEO agency in Karachi provides integrated execution across all disciplines simultaneously." },
  { q: "How do I choose the right SEO company in Karachi?", a: "To choose the right SEO company in Karachi, evaluate these factors: (1) Verifiable track record — ask for Google Search Console screenshots and Ahrefs ranking history showing before/after data for named client campaigns. (2) Methodology transparency — a reputable agency will clearly explain their process, what deliverables you receive each month, and how they measure success. (3) No unrealistic guarantees — ethical SEO agencies never promise 'page 1 in 30 days' or guaranteed rankings, because Google's algorithm is outside any agency's control. (4) Pricing alignment — SEO in Karachi below PKR 30,000/month cannot fund legitimate link building or content production. (5) Direct communication — you should have direct access to the person managing your account, not just an account manager reading from a report." },
  { q: "What are the red flags when hiring an SEO agency in Karachi?", a: "Red flags when hiring an SEO agency in Karachi include: guaranteed first-page rankings within a fixed short timeframe (a sign of black-hat tactics); extremely low pricing (PKR 5,000–15,000/month cannot fund legitimate white-hat SEO); use of private blog networks (PBNs) or mass link schemes that risk Google manual actions; vague monthly reports that only show vanity metrics like impressions without showing keyword position changes; inability to explain search intent classification or entity-based optimisation; no case studies or verifiable client results; and agencies that outsource all work offshore without local Karachi market knowledge." },
  { q: "How long does it take an SEO agency to deliver results in Karachi?", a: "Most Karachi businesses see measurable ranking improvements within 90–120 days of starting with a professional SEO agency. Technical fixes and Google Business Profile optimisation produce visible changes within 30–45 days. Competitive keywords in industries like real estate, healthcare, and e-commerce typically require 4–6 months for significant organic traffic gains. Long-tail and neighbourhood-specific searches can rank within 6–8 weeks. Monthly progress reports track keyword position changes, organic CTR improvements, backlink acquisition, and Core Web Vitals scores throughout the engagement." },
  { q: "How much does an SEO agency charge in Karachi?", a: "SEO agency pricing in Karachi ranges from PKR 50,000 to PKR 300,000+ per month depending on campaign scope, keyword competition, and deliverable volume. Entry-level packages (PKR 50,000–80,000/month) cover technical fixes, on-page optimisation, and basic local SEO. Mid-tier packages (PKR 80,000–150,000/month) add content production and link building. Enterprise packages (PKR 150,000–300,000+/month) include full semantic content strategy, high-DR link acquisition, and comprehensive reporting. Engagements are flexible and month-to-month — no long-term contract lock-ins." },
  { q: "What SEO services does NG Digital provide in Karachi?", a: "NG Digital in Karachi provides comprehensive full-service SEO including: technical SEO audits (100+ checkpoints), on-page optimisation with entity-based content strategy, off-page SEO and high-DR link building, local SEO with Google Business Profile optimisation across all Karachi neighbourhoods, e-commerce SEO for Shopify, WooCommerce, and Magento stores, content strategy with topical authority mapping, keyword research with bilingual targeting (English and Urdu), website migration SEO, international SEO for export businesses, and AI search optimisation for Google's evolving AI Overview features." },
  { q: "What makes NG Digital different from other SEO companies in Karachi?", a: "Three key differentiators: First, direct access to a Google-certified SEO professional with 10+ years of experience — Naveed personally manages every campaign with no outsourcing to junior staff. Second, a proven track record across 50+ campaigns including international results like ranking #1 for 'Beverly Hills dental implants' — verifiable with full Search Console data. Third, a proprietary semantic SEO methodology built on entity-based optimisation, topical authority mapping, and the Koray framework — not the generic template strategies that most Karachi agencies copy from outdated Western playbooks." },
  { q: "Do you offer SEO services for e-commerce stores in Karachi?", a: "Yes, e-commerce SEO is a core speciality of this agency. Shopify, WooCommerce, Magento, BigCommerce, and OpenCart stores are optimised with: product page SEO using structured data and entity-based descriptions, category architecture that avoids keyword cannibalization, faceted navigation handling to prevent duplicate content, site speed optimisation for large product catalogs, and internal linking strategies that distribute link equity to high-converting pages. One Shopify client saw 350% organic revenue growth after product page restructuring and schema implementation." },
  { q: "Can your SEO agency help with Google Business Profile optimisation in Karachi?", a: "Absolutely. Local SEO and Google Business Profile (GBP) optimisation is foundational to the Karachi SEO strategy. The GBP listing is optimised with accurate NAP data, strategic primary and secondary category selection, keyword-rich business descriptions, regular Google Posts, review generation strategies, photo optimisation, and Q&A management. Neighbourhood-specific landing pages are created targeting areas like DHA, Clifton, Gulshan-e-Iqbal, and PECHS for maximum local pack visibility." },
  { q: "How do you protect clients from Google algorithm updates?", a: "The SEO methodology is built on white-hat, algorithm-proof principles that Google consistently rewards regardless of update: E-E-A-T signals (Experience, Expertise, Authoritativeness, Trustworthiness) embedded throughout site architecture; semantic content depth that satisfies the full search intent behind every target keyword; and technical excellence ensuring pages pass Core Web Vitals thresholds. During Google's Helpful Content Updates of 2023 and 2024, 94% of clients maintained or improved their rankings because the approach prioritises genuine content quality over manipulative tactics." },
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

/* ─── Static data ─── */
const stats = [
  { value: "350%+", label: "Avg. Organic Traffic Growth", sub: "Across all active agency clients" },
  { value: "50+", label: "SEO Campaigns Delivered", sub: "Pakistan & international markets" },
  { value: "10+", label: "Years of Experience", sub: "Professional SEO since 2014" },
  { value: "94%", label: "Clients Retained Rankings", sub: "Through major Google updates" },
];

const services = [
  { icon: Search, title: "Technical SEO", desc: "Core Web Vitals optimisation, crawl efficiency, structured data implementation, and site architecture engineering for peak search performance.", link: "/technical-seo" },
  { icon: Globe, title: "Local SEO Karachi", desc: "Hyperlocal Google Business Profile optimisation, NAP consistency management, and neighbourhood-level targeting across all Karachi areas.", link: "/local-seo-karachi" },
  { icon: BarChart3, title: "On-Page SEO", desc: "Entity-based content optimisation, semantic keyword placement, title tag engineering, internal linking architecture, and intent-layered content strategy.", link: "/on-page-seo" },
  { icon: Zap, title: "Off-Page SEO & Link Building", desc: "High-DR backlinks from authoritative Pakistani and international publications, contextual guest posts, and digital PR campaigns.", link: "/off-page-seo" },
  { icon: ShieldCheck, title: "SEO Audits", desc: "100+ point comprehensive audits covering page speed, mobile usability, crawlability, indexation, schema validation, and competitive gap analysis.", link: "/seo-audit" },
  { icon: TrendingUp, title: "E-commerce SEO", desc: "Product page optimisation, category architecture, faceted navigation handling, and structured data for Shopify, WooCommerce, and Magento stores.", link: "/ecommerce-seo" },
  { icon: FileSearch, title: "Keyword Research", desc: "Search intent classification, competitor keyword gap analysis, long-tail opportunity mapping, and bilingual targeting (English and Urdu).", link: "/keyword-research" },
  { icon: Layers, title: "Content Strategy", desc: "Topical authority mapping, content cluster architecture, pillar page development, and editorial calendar planning aligned with search demand.", link: "/content-strategy-seo" },
  { icon: Target, title: "AI Search Optimisation", desc: "Optimisation for Google AI Overviews, SGE, and next-generation search experiences to maintain visibility as search evolves.", link: "/ai-search-optimization" },
];

const packages = [
  {
    name: "Growth",
    price: "PKR 50,000",
    period: "/month",
    best: "Startups & SMBs",
    items: ["Technical SEO audit & fixes", "10 target keywords", "On-page optimisation (5 pages)", "Google Business Profile setup", "Monthly ranking report"],
    cta: "Get Started",
  },
  {
    name: "Authority",
    price: "PKR 100,000",
    period: "/month",
    best: "Established businesses",
    featured: true,
    items: ["Everything in Growth", "25 target keywords", "Content strategy & 2 articles/month", "Link building (5 high-DR backlinks)", "Core Web Vitals remediation", "Competitor gap analysis"],
    cta: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "PKR 200,000+",
    period: "/month",
    best: "Multi-location & e-commerce",
    items: ["Everything in Authority", "Unlimited keywords", "Full semantic content cluster", "10+ high-DR backlinks/month", "International / e-commerce SEO", "Weekly reporting & strategy calls"],
    cta: "Custom Quote",
  },
];

const agencyProcess = [
  { step: "01", title: "Free Discovery Call", desc: "30-minute call to understand your business goals, current SEO position, target keywords, and competitive landscape. No obligation." },
  { step: "02", title: "Full Site Audit", desc: "100+ point technical audit covering Core Web Vitals, indexation health, content gaps, backlink profile, and competitor analysis delivered within 5 business days." },
  { step: "03", title: "Strategy Proposal", desc: "Custom SEO strategy document covering target keyword map, content plan, technical roadmap, and 6-month projection for organic traffic growth." },
  { step: "04", title: "Execution Begins", desc: "Month 1 focuses on technical fixes and on-page optimisation. Content production and link building ramp up from month 2 as technical foundations are secured." },
  { step: "05", title: "Monthly Reporting", desc: "Detailed report every month: keyword position changes, organic CTR movements, traffic growth, backlinks acquired, Core Web Vitals scores, and next month's priorities." },
  { step: "06", title: "Continuous Optimisation", desc: "SEO is not a one-time project. Each month's data feeds the next cycle — testing, iterating, and scaling what works to compound organic growth over time." },
];

const agencyVsFreelancer = [
  { factor: "Scope coverage", agency: "Technical + content + links managed simultaneously", freelancer: "Usually specialises in one discipline" },
  { factor: "Scalability", agency: "Can scale content and links as budget grows", freelancer: "Limited by single person's capacity" },
  { factor: "Accountability", agency: "Structured reporting and deliverable tracking", freelancer: "Variable — depends on individual" },
  { factor: "Tools access", agency: "Full enterprise stack (Ahrefs, SEMrush, Screaming Frog)", freelancer: "May have limited tool access" },
  { factor: "Best for", agency: "Businesses needing full-channel SEO management", freelancer: "Specific one-time tasks or consulting" },
];

const industries = [
  { title: "E-commerce & Retail", desc: "Product SEO, category optimisation, and structured data for online stores.", link: "/ecommerce-seo" },
  { title: "Real Estate", desc: "Property listing optimisation and local map pack rankings for Karachi agencies.", link: "/real-estate-seo" },
  { title: "Healthcare & Dental", desc: "YMYL-compliant content, medical schema, and patient acquisition strategies.", link: "/dental-seo" },
  { title: "Law Firms", desc: "Practice area optimisation, legal schema, and local SEO for Karachi law firms.", link: "/law-firm-seo" },
  { title: "SaaS & Technology", desc: "Product-led SEO and programmatic content strategies for software companies.", link: "/saas-seo" },
  { title: "Manufacturing & B2B", desc: "Industrial keyword targeting and international SEO for export manufacturers.", link: "/manufacturing-seo" },
  { title: "Restaurants & Food", desc: "GBP optimisation, menu schema, and local pack strategies for food businesses.", link: "/restaurant-seo" },
  { title: "Accounting & Finance", desc: "Service page optimisation and trust signals for accounting firms.", link: "/accounting-firm-seo" },
  { title: "Plumbing & Home Services", desc: "Local service area targeting and review generation for home service providers.", link: "/plumber-seo" },
  { title: "HVAC & Maintenance", desc: "Seasonal keyword strategies and emergency service visibility.", link: "/hvac-seo" },
];

const karachiAreas = [
  { name: "DHA Defence", link: "/dha-defence", desc: "Premium service businesses competing for high-value local visibility." },
  { name: "Clifton", link: "/clifton", desc: "Upscale commercial hub with intense competition across all sectors." },
  { name: "Gulshan-e-Iqbal", link: "/gulshan-e-iqbal", desc: "Dense competition in healthcare, education, and retail services." },
  { name: "PECHS", link: "/pechs", desc: "Strong demand for professional services, restaurants, and retail." },
  { name: "North Nazimabad", link: "/north-nazimabad", desc: "Established area with growing online search adoption." },
  { name: "Gulistan-e-Johar", link: "/gulistan-e-johar", desc: "Rapidly growing population with increasing local search demand." },
  { name: "Saddar", link: "/saddar", desc: "Historic commercial center with wholesale and retail businesses." },
  { name: "Korangi", link: "/korangi", desc: "Industrial zone where B2B businesses need targeted SEO strategies." },
  { name: "Malir", link: "/malir", desc: "Expanding residential area with emerging service-based search queries." },
  { name: "Nazimabad", link: "/nazimabad", desc: "High-density area with strong demand for local healthcare and education." },
  { name: "FB Area", link: "/fb-area", desc: "Mixed commercial-residential zone with diverse search opportunities." },
  { name: "Tariq Road", link: "/tariq-road", desc: "Major shopping district with high retail and fashion search volume." },
  { name: "Bahadurabad", link: "/bahadurabad", desc: "Commercial hub with food, electronics, and professional services." },
  { name: "Shahrah-e-Faisal", link: "/shahrah-e-faisal", desc: "Corporate corridor with B2B and professional service demand." },
  { name: "Scheme 33", link: "/scheme-33", desc: "Developing area with growing digital adoption and local searches." },
];

const tools = [
  "Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console",
  "Google Analytics 4", "Surfer SEO", "ProSEOToolkit.com",
  "PageSpeed Insights", "GTmetrix", "Schema Markup Validator",
];

/* ─── Star rating component ─── */
const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5 mb-3">
    {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
  </div>
);

/* ─── Page ─── */
const SeoAgencyKarachi = () => (
  <Layout>
    <SeoHead
      title="SEO Agency Karachi | Naveed Ganatra — 350%+ Traffic Growth"
      description="Karachi's full-service SEO agency with 10+ years experience. NG Digital delivers 350%+ organic traffic growth through technical SEO, semantic content strategy, and link building. Free consultation."
      canonical="https://seoexpertinkarachi.com/seo-agency-karachi"
    />
    <JsonLd data={organizationSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={serviceSchema} />
    <JsonLd data={faqSchema} />
    <JsonLd data={aggregateRatingSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO Agency Karachi — hero">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="section-eyebrow mb-4">Full-Service SEO Agency · Karachi, Pakistan</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-6 leading-[1.1]">
                SEO Agency in Karachi
                <span className="block mt-2 text-primary">— Data-Driven Organic Growth</span>
              </h1>
              <p className="text-lg text-body mb-5">
                NG Digital is a <strong className="text-heading">full-service SEO company in Karachi</strong> that helps businesses dominate Google's first page through semantic optimisation, technical excellence, and hyperlocal strategies built on 10+ years of hands-on experience.
              </p>
              <p className="text-base text-body mb-5">
                Whether you are looking for reliable <strong>SEO services in Karachi</strong> for your startup or need an enterprise-level SEO partner for multi-city campaigns, the agency combines deep local market knowledge with global SEO best practices. Over 50 Karachi businesses — from DHA clinics and Clifton law firms to Gulshan e-commerce stores — have achieved measurable revenue growth through organic search.
              </p>
              <p className="text-base text-body mb-8">
                The approach is built on entity-based optimisation, topical authority mapping, and E-E-A-T signals that Google's algorithms reward consistently — not generic playbooks or outsourced link schemes. Prefer working with a dedicated individual? See the <Link to="/" className="text-primary hover:underline">SEO Expert in Karachi</Link> page for a 1-on-1 engagement option.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Google Certified", "10+ Years Experience", "50+ Campaigns", "4.9★ Rating"].map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Free SEO Consultation <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="btn-ghost">View Case Studies</Link>
              </div>
            </div>
            <LeadGenForm />
          </div>
        </div>
      </section>

      {/* ══ 2. STATS ══ */}
      <section className="stats-band section-padding-sm" aria-label="Agency performance metrics">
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

      {/* ══ 3. WHAT IS AN SEO AGENCY — definitional, Koray attribute coverage ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO agency in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition & Role</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Agency and What Does It Do?
            </h2>
            <div className="space-y-4 text-body">
              <p>
                An SEO agency is an organisation that provides systematic search engine optimisation services — spanning <Link to="/technical-seo" className="text-primary hover:underline">technical SEO</Link>, semantic content strategy, link acquisition, and local SEO — to help businesses rank higher on Google and capture organic traffic that converts to revenue. Unlike a solo SEO consultant who handles tasks sequentially, a full-service SEO agency manages the entire organic search channel simultaneously, with integrated execution across all disciplines.
              </p>
              <p>
                A professional <strong>SEO agency in Karachi</strong> performs a systematic process: auditing the client's existing website for technical issues, indexation gaps, and content weaknesses; developing a tailored keyword strategy based on search intent classification and competitor gap analysis; executing on-page optimisation using entity-based content frameworks; acquiring authoritative backlinks through outreach, guest posting, and digital PR; and delivering monthly reporting on keyword position changes, organic CTR improvements, and conversion metrics.
              </p>
              <p>
                The difference between hiring a Karachi SEO agency and attempting in-house SEO comes down to tools, methodology, and time. Professional SEO requires enterprise-grade software (Ahrefs, SEMrush, Screaming Frog — collectively costing PKR 150,000+/month to license), deep understanding of Google's evolving ranking signals, and consistent execution over 6–12 months. Businesses that attempt DIY SEO with outdated tactics or single-discipline freelancers typically waste 6–12 months before realising they need a structured agency approach.
              </p>
              <p>
                Organic search remains the most cost-effective customer acquisition channel — delivering <strong>5.66× higher organic CTR</strong> than paid ads and building compounding visibility over time. Businesses that invest in a professional <strong>SEO company in Karachi</strong> consistently outperform competitors relying solely on paid advertising, because organic rankings continue generating traffic and leads even when ad budgets are paused.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. HOW TO CHOOSE AN SEO AGENCY — evaluation intent ══ */}
      <section className="section-padding" aria-label="How to choose an SEO company in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Buyer's Guide</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              How to Choose the Right SEO Company in Karachi
            </h2>
            <p className="text-body mb-8">
              Karachi has hundreds of agencies and freelancers offering SEO services — ranging from genuine experts to operations that sell meaningless reports. Evaluating the right partner requires asking the right questions and knowing what red flags to watch for.
            </p>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {[
                { icon: CheckCircle2, title: "Ask for verifiable results", col: "green", body: "Request Google Search Console screenshots and Ahrefs ranking history showing before/after data for named client campaigns — with dates visible. Anyone unwilling to share this data is hiding poor results." },
                { icon: CheckCircle2, title: "Evaluate methodology transparency", col: "green", body: "A reputable SEO agency in Karachi explains exactly what work will be done each month, what deliverables you receive, and how success is measured. Vague 'we do everything' answers are a warning sign." },
                { icon: AlertTriangle, title: "Avoid guaranteed ranking promises", col: "red", body: "No ethical SEO company in Karachi can guarantee specific keyword rankings — Google's algorithm is outside any agency's control. Any agency making such guarantees is either lying or planning black-hat tactics." },
                { icon: AlertTriangle, title: "Watch for black-hat red flags", col: "red", body: "Private blog networks (PBNs), mass directory submissions, keyword stuffing, and purchased link schemes produce short-term gains then earn Google penalties. Always ask how links are acquired." },
                { icon: CheckCircle2, title: "Check pricing realism", col: "green", body: "Legitimate SEO in Karachi below PKR 30,000/month cannot fund real link building or quality content production. Ultra-low pricing signals either outsourced work or automated tools with no strategic value." },
                { icon: CheckCircle2, title: "Demand direct access", col: "green", body: "You should have direct access to the person managing your SEO campaign — not just an account manager who relays messages. Direct communication means faster decisions and genuine accountability." },
              ].map((item) => (
                <div key={item.title} className={`metric-card flex items-start gap-3 ${item.col === "red" ? "border-red-200 bg-red-50/30" : ""}`}>
                  <item.icon className={`h-5 w-5 shrink-0 mt-0.5 ${item.col === "red" ? "text-red-500" : "text-primary"}`} />
                  <div>
                    <h3 className="font-semibold text-heading text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-body">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. WHY CHOOSE THIS AGENCY ══ */}
      <section className="section-padding surface-sunken" aria-label="Why choose NG Digital Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Why This Agency</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose Naveed Ganatra as Your SEO Agency in Karachi?
            </h2>
            <p className="text-body">
              Choosing the right <strong>SEO company in Karachi</strong> is a critical business decision. Here is what separates this agency from generic SEO providers in Pakistan's crowded digital marketing landscape.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "Proven Track Record", body: "350%+ average organic traffic growth across logistics, healthcare, dental, e-commerce, real estate, and manufacturing. Ranked #1 internationally for 'Beverly Hills dental implants' within 7 months." },
              { icon: Users, title: "Direct Access, No Middlemen", body: "Naveed personally manages every campaign — strategy, execution, and reporting. No junior account managers, no offshore outsourcing. Direct WhatsApp access throughout the engagement." },
              { icon: Wrench, title: "Enterprise-Grade Tools", body: "Full stack: Ahrefs, SEMrush, Screaming Frog, Surfer SEO, and proprietary ProSEOToolkit.com for entity analysis. The same tools used by top agencies in New York, London, and Dubai." },
              { icon: ShieldCheck, title: "Algorithm-Proof Methodology", body: "94% of clients maintained or improved rankings during Google's Helpful Content Updates — because the strategy is built on E-E-A-T, semantic depth, and technical excellence, not manipulative shortcuts." },
              { icon: Globe, title: "Bilingual Karachi Market Expertise", body: "Deep understanding of Karachi's bilingual search ecosystem (English and Urdu), mobile-first 4G users, neighbourhood-level competition, and industry-specific compliance requirements." },
              { icon: BarChart3, title: "Transparent ROI Reporting", body: "Monthly reports tracking keyword positions, organic CTR, Core Web Vitals, backlink growth, and conversion metrics. No vanity metrics — every line item ties to measurable business revenue." },
            ].map((c) => (
              <div key={c.title} className="metric-card flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-heading mb-2 text-sm">{c.title}</h3>
                <p className="text-sm text-body">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. SEO AGENCY VS FREELANCER ══ */}
      <section className="section-padding" aria-label="SEO agency vs freelancer Karachi comparison">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Comparison</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 heading-underline">
              SEO Agency vs Freelancer — What's Right for Your Karachi Business?
            </h2>
            <p className="text-body mb-8">
              The choice between an SEO agency and a freelancer depends on your campaign scope, budget, and the breadth of work required. Both models have legitimate use cases — here is an honest breakdown.
            </p>
            <div className="overflow-x-auto rounded-xl border mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="surface-sunken border-b">
                    <th className="text-left px-4 py-3 font-semibold text-heading">Factor</th>
                    <th className="text-left px-4 py-3 font-semibold text-primary">SEO Agency (Naveed Ganatra)</th>
                    <th className="text-left px-4 py-3 font-semibold text-heading">Freelancer / Solo Consultant</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyVsFreelancer.map((row, i) => (
                    <tr key={row.factor} className={i % 2 === 0 ? "" : "surface-sunken"}>
                      <td className="px-4 py-3 font-medium text-heading border-b">{row.factor}</td>
                      <td className="px-4 py-3 text-body border-b">
                        <span className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />{row.agency}</span>
                      </td>
                      <td className="px-4 py-3 text-body border-b">{row.freelancer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">Prefer a 1-on-1 dedicated expert?</strong> The agency structure works best for businesses needing full-channel SEO management. For a more focused personal engagement, see the{" "}
                <Link to="/" className="text-primary font-semibold hover:underline">SEO Expert in Karachi page →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. SERVICES ══ */}
      <section className="section-padding surface-sunken" aria-label="Complete SEO services from Karachi agency">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Complete SEO Services Our Karachi Agency Provides
            </h2>
            <p className="text-body">
              From <Link to="/technical-seo" className="text-primary hover:underline">technical foundations</Link> to <Link to="/content-strategy-seo" className="text-primary hover:underline">content strategy</Link> and <Link to="/off-page-seo" className="text-primary hover:underline">link building</Link> — the full spectrum of SEO services tailored for Karachi's bilingual, mobile-first search ecosystem.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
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
          <div className="mt-8 text-center">
            <Link to="/seo-services" className="btn-ghost inline-flex">
              View All SEO Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 8. PRICING PACKAGES ══ */}
      <section className="section-padding" aria-label="SEO agency pricing packages Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Pricing</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Agency Pricing in Karachi — Transparent Packages
            </h2>
            <p className="text-body">
              No hidden fees, no long-term contracts. Month-to-month engagements with clear deliverables at every tier. All packages include direct WhatsApp access to Naveed and monthly reporting.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`rounded-xl border flex flex-col ${pkg.featured ? "border-primary bg-primary/5 relative" : "border-border bg-card"}`}>
                {pkg.featured && (
                  <div className="absolute -top-3 left-0 right-0 flex justify-center">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <div className="p-6 flex-1">
                  <h3 className="font-bold text-heading text-lg mb-1">{pkg.name}</h3>
                  <p className="text-xs text-subtle mb-4">Best for: {pkg.best}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-sm text-subtle">{pkg.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-body">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 pt-0">
                  <a
                    href="https://wa.me/923232877850"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pkg.featured ? "btn-primary w-full justify-center" : "btn-ghost w-full justify-center"}
                  >
                    {pkg.name === "Enterprise" ? "Get Custom Quote" : "Get Started"} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-subtle mt-6">All packages are month-to-month. No setup fees. Cancel anytime. Custom packages available for specific campaign requirements.</p>
        </div>
      </section>

      {/* ══ 9. PROCESS ══ */}
      <section className="section-padding surface-sunken" aria-label="How Karachi SEO agency works step by step">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Process</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How NG Digital Works — Step by Step
            </h2>
            <p className="text-body">
              A structured, transparent process from first contact to compounding organic growth. No black-box methodology — every step is explained, every deliverable is defined before work begins.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {agencyProcess.map((s) => (
              <div key={s.step} className="metric-card relative overflow-hidden">
                <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{s.step}</div>
                <span className="text-xs font-mono font-bold text-primary mb-2 block">{s.step}</span>
                <h3 className="font-semibold text-heading mb-2 text-sm">{s.title}</h3>
                <p className="text-sm text-body">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 10. THREE PILLARS ══ */}
      <section className="section-padding" aria-label="SEO agency pillars — technical on-page off-page">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Core Disciplines</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Three Pillars of Our SEO Agency Strategy
            </h2>
            <p className="text-body">A successful SEO campaign requires mastery across three interconnected disciplines. Weakness in any one pillar limits the entire strategy — which is why all three are managed simultaneously.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                title: "On-Page SEO", link: "/on-page-seo",
                body: "On-page optimisation ensures Google's NLP understands your content's semantic authority. The agency implements entity-based content optimisation — going beyond keyword density to establish the topical relationships Google rewards with featured snippets and higher rankings.",
                items: ["Title & meta optimisation", "Header hierarchy (H1–H6)", "Semantic keyword placement", "Internal linking architecture", "Image & alt text optimisation", "URL structure & canonicals"],
              },
              {
                title: "Off-Page SEO", link: "/off-page-seo",
                body: "Off-page SEO builds domain authority and link equity through external signals. The agency acquires high-quality backlinks from authoritative Pakistani and international domains using white-hat outreach and digital PR campaigns — never PBNs or paid link schemes.",
                items: ["High-DR backlink acquisition", "Guest posting on authority sites", "Digital PR & brand mentions", ".pk domain link building", "Local citation management", "Link equity distribution"],
              },
              {
                title: "Technical SEO", link: "/technical-seo",
                body: "Technical SEO ensures crawlers can efficiently discover, render, and index your content. The agency addresses Core Web Vitals, mobile responsiveness, structured data, crawl budget optimisation, and site architecture to maximise crawl efficiency and indexation health.",
                items: ["Core Web Vitals (LCP, INP, CLS)", "Crawl budget management", "Structured data / schema markup", "Mobile-first indexing readiness", "Site architecture & XML sitemaps", "HTTPS & security hardening"],
              },
            ].map((p) => (
              <div key={p.title} className="metric-card flex flex-col">
                <h3 className="font-semibold text-heading mb-3 text-lg">{p.title}</h3>
                <p className="text-sm text-body mb-5">{p.body}</p>
                <ul className="space-y-2 flex-1">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-body">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />{item}
                    </li>
                  ))}
                </ul>
                <Link to={p.link} className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-5 hover:underline">
                  Full {p.title} guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 11. TESTIMONIALS ══ */}
      <section className="section-padding surface-sunken" aria-label="Client results from SEO agency Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Client Results</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Results Delivered by Our SEO Agency in Karachi
            </h2>
            <p className="text-body">Real results from real businesses — revenue growth and market dominance achieved through organic search, not paid advertising.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {agencyReviews.map((r) => (
              <article key={r.name} className="metric-card flex flex-col">
                <Stars n={r.rating} />
                <p className="text-sm text-body mb-5 flex-1 italic">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                    {r.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-heading text-sm">{r.name}</p>
                    <p className="text-xs text-subtle">{r.role}</p>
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

      {/* ══ 12. INDUSTRIES ══ */}
      <section className="section-padding" aria-label="Industries served by SEO agency Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Industries</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Industries Our SEO Agency Serves in Karachi
            </h2>
            <p className="text-body">Every industry has unique search patterns and competitive dynamics. The agency builds industry-specific strategies — not one-size-fits-all templates.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind) => (
              <Link key={ind.title} to={ind.link} className="metric-card group">
                <h3 className="font-semibold text-heading mb-2 group-hover:text-primary transition-colors text-sm">{ind.title}</h3>
                <p className="text-xs text-body mb-3">{ind.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">Learn more <ArrowRight className="h-3 w-3" /></span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {[["Startups", "/seo-for-startups"], ["WordPress SEO", "/wordpress-seo"], ["Shopify SEO", "/shopify-seo"], ["WooCommerce SEO", "/woocommerce-seo"], ["Magento SEO", "/magento-seo"], ["International SEO", "/international-seo"], ["YouTube SEO", "/youtube-seo"], ["White Label SEO", "/white-label-seo"]].map(([label, href]) => (
              <Link key={label} to={href} className="area-pill text-xs">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 13. KARACHI AREAS ══ */}
      <section className="section-padding surface-sunken" aria-label="Local SEO across all Karachi neighbourhoods">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Hyperlocal SEO</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Agency Services Across All Karachi Neighbourhoods
            </h2>
            <p className="text-body">
              The agency targets specific Karachi neighbourhoods with dedicated landing pages, localised Google Business Profile optimisation, and geo-targeted content that captures "near me" and area-specific search queries at the locality level.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {karachiAreas.map((area) => (
              <Link key={area.name} to={area.link} className="metric-card group flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-heading group-hover:text-primary transition-colors text-sm">{area.name}</h3>
                  <p className="text-xs text-body mt-0.5">{area.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 14. TOOLS ══ */}
      <section className="section-padding" aria-label="SEO tools used by agency in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-eyebrow mb-3">Technology Stack</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Enterprise-Grade SEO Tools Used by Our Karachi Agency
            </h2>
            <p className="text-body max-w-2xl mx-auto mb-10">
              The same premium tools trusted by top SEO agencies worldwide — giving every client Fortune 500-level competitive intelligence and technical analysis.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool) => (
                <span key={tool} className="tool-chip"><Wrench className="h-3.5 w-3.5 text-primary shrink-0" />{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 15. PAKISTAN CITIES ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO agency services across Pakistan cities">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Locations</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Agency Services Beyond Karachi — Across Pakistan
            </h2>
            <p className="text-body">While Karachi is the home base, the agency delivers professional SEO services to businesses across all major Pakistani cities with the same data-driven methodology.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[["SEO Agency Lahore", "/seo-agency-lahore"], ["SEO Agency Islamabad", "/seo-agency-islamabad"], ["SEO Agency Rawalpindi", "/seo-agency-rawalpindi"], ["SEO Agency Faisalabad", "/seo-agency-faisalabad"], ["SEO Agency Multan", "/seo-agency-multan"], ["SEO Agency Gujranwala", "/seo-agency-gujranwala"], ["SEO Agency Hyderabad", "/seo-agency-hyderabad"], ["SEO Agency Peshawar", "/seo-agency-peshawar"], ["SEO Agency Quetta", "/seo-agency-quetta"]].map(([name, link]) => (
              <Link key={name} to={link} className="area-pill text-sm">
                <MapPin className="h-3.5 w-3.5 text-primary" />{name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 16. FAQ ══ */}
      <section className="section-padding surface-sunken" aria-label="FAQ — SEO agency Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked Questions — SEO Agency in Karachi
            </h2>
            <p className="text-body">
              Answers to the most common questions about what an SEO agency does, how to choose one, what results to expect, how pricing works, and what red flags to avoid in Karachi's market.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqData.map((f, i) => (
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

      {/* ══ 17. CROSS-LINKS — cluster pages ══ */}
      <section className="section-padding" aria-label="Related SEO resources">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Before You Decide</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">
              Useful Guides for Businesses Evaluating SEO in Karachi
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: "What SEO Costs in Karachi", href: "/seo-expert-cost-karachi", sub: "PKR pricing tiers, hidden costs, ROI framework" },
                { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "10 questions, proposal scoring, contract checklist" },
                { label: "Freelance Expert vs Agency", href: "/freelance-seo-expert-karachi", sub: "Which model fits your business stage" },
                { label: "SEO Consulting", href: "/seo-consulting", sub: "Strategy and direction without full execution" },
                { label: "Credentials & Certifications", href: "/google-certified-seo-expert-pakistan", sub: "What Google certification actually means" },
                { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — 1-on-1 independent specialist" },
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

      {/* ══ 18. CTA ══ */}
      <CtaBanner heading="Ready to Grow Your Karachi Business with Professional SEO?" />

    </main>
  </Layout>
);

export default SeoAgencyKarachi;
