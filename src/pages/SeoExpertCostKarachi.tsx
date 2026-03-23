import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, XCircle, AlertTriangle, TrendingUp,
  DollarSign, Calculator, Clock, BarChart3, Wrench, FileText,
  Info, Star,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert Cost in Karachi", url: "https://seoexpertinkarachi.com/seo-expert-cost-karachi" },
]);

const webPage = buildWebPage({
  name: "How Much Does an SEO Expert Cost in Karachi? — Honest 2026 Pricing Guide",
  description: "Honest breakdown of SEO expert costs in Karachi and Pakistan. What PKR 25,000, 60,000, and 150,000/month actually buys, hidden costs nobody mentions, ROI framework, and when SEO is not worth it.",
  url: "https://seoexpertinkarachi.com/seo-expert-cost-karachi",
});

const costServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Much Does an SEO Expert Cost in Karachi? Honest 2026 Pricing Guide",
  description: "Complete guide to SEO expert pricing in Karachi and Pakistan — what each budget tier actually delivers, hidden costs, ROI framework, and red flag pricing.",
  author: { "@type": "Person", name: "Naveed Ganatra", url: "https://seoexpertinkarachi.com/" },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  url: "https://seoexpertinkarachi.com/seo-expert-cost-karachi",
  dateModified: "2026-03-01",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does an SEO expert cost in Karachi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO expert costs in Karachi range from PKR 25,000 to PKR 300,000+ per month depending on three things: what work is actually being done, how competitive your target keywords are, and whether you are hiring a freelance expert or a full agency. At PKR 25,000–40,000/month you get foundational work — technical fixes, on-page optimisation, basic local SEO. At PKR 60,000–100,000/month you get content production, link building, and more aggressive keyword targeting. At PKR 150,000–300,000+/month you get full-service execution including high-DR link acquisition, regular content clusters, and competitive national keyword campaigns. Anything below PKR 20,000/month cannot fund legitimate SEO — the economics simply do not work.",
      },
    },
    {
      "@type": "Question",
      name: "Why does SEO pricing vary so much in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO cost in Pakistan varies because SEO is not one thing — it is a bundle of different activities each with its own cost structure. Technical SEO (fixing website issues) is relatively fixed-cost and does not vary much between campaigns. Content production (writing articles, optimising pages) varies by volume and quality. Link building varies enormously — a single high-DR backlink from an authoritative Pakistani publication costs PKR 15,000–50,000 on its own. Tool costs add PKR 15,000–30,000/month (Ahrefs, SEMrush, Screaming Frog in USD). An SEO expert quoting PKR 8,000/month has either excluded all of these costs or is providing work of genuinely no value.",
      },
    },
    {
      "@type": "Question",
      name: "What does PKR 40,000/month SEO actually deliver?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At PKR 40,000/month, a legitimate SEO expert in Karachi can deliver: a full technical audit and fixes (month 1), on-page optimisation of your existing pages (ongoing), Google Business Profile setup and optimisation, basic keyword research and mapping, monthly reporting, and foundational local SEO. What it cannot fund at this price: regular content production (each article costs PKR 5,000–15,000 to produce well), high-DR link building (each link costs PKR 15,000–50,000+), or aggressive competitive keyword campaigns. PKR 40,000 is a realistic starting point for local businesses with low competition — not for national e-commerce or highly competitive B2B keywords.",
      },
    },
    {
      "@type": "Question",
      name: "What hidden costs does SEO have that nobody mentions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The hidden costs of SEO that most providers don't mention upfront: (1) Content production — quality articles cost PKR 5,000–20,000 each to research and write; a content strategy may require 4–8 articles/month. (2) SEO tools — Ahrefs costs $99–199/month (PKR 27,000–55,000), SEMrush similar, Screaming Frog £200/year. Legitimate experts pay these; budget providers don't use them. (3) Link building — individual high-DR backlinks from Pakistani publications cost PKR 15,000–50,000 each; international links cost significantly more. (4) Technical fixes — if your site has deep technical issues, developer time to fix them is separate from SEO expert fees. (5) Website speed improvements — image compression, caching, and hosting upgrades may be needed before SEO can perform.",
      },
    },
    {
      "@type": "Question",
      name: "Is cheap SEO worth it in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Cheap SEO in Pakistan — below PKR 15,000–20,000/month — is not worth it, and is actively dangerous to your website. At this price point, the provider cannot afford legitimate tools, cannot produce quality content, and cannot acquire real backlinks. What they deliver instead: automated backlinks from private blog networks (PBNs) that Google penalises, keyword stuffing that degrades user experience, reports filled with vanity metrics (impressions, not rankings), and in worst cases, manual action penalties that remove your site from Google entirely. Recovering from a Google penalty costs more time and money than never hiring the cheap provider in the first place.",
      },
    },
    {
      "@type": "Question",
      name: "How do I calculate the ROI of hiring an SEO expert in Karachi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To calculate SEO ROI in Pakistan: first establish your current organic traffic value — how much would you pay in Google Ads for the same clicks? (Average CPC in Pakistan ranges from PKR 30–300 depending on industry). Multiply monthly organic clicks × average CPC = current organic traffic value. Then estimate what first-page rankings for your target keywords would deliver — typically 3–10x more clicks than current positions. Subtract the monthly SEO investment. The break-even point for most Karachi businesses is 4–8 months. After that, organic traffic compounds without proportional cost increases — unlike paid advertising which stops the moment you stop paying.",
      },
    },
  ],
};

/* ─── Cost factors ─── */
const costFactors = [
  {
    factor: "Keyword competitiveness",
    low: "Local service queries — 'dentist Gulshan Karachi,' 'restaurant Clifton.' Relatively few competitors investing in SEO. Rankings achievable within 3–5 months at moderate investment.",
    high: "National commercial queries — 'best online shopping Pakistan,' 'real estate Karachi.' Dozens of well-funded competitors. Requires sustained content and link investment to compete.",
    impact: "High",
  },
  {
    factor: "Your website's starting condition",
    low: "Modern, well-structured website with no major technical issues. Technical SEO phase is short — effort moves quickly to content and links.",
    high: "Old, unstructured website with hundreds of errors, duplicate content, and poor mobile performance. Technical remediation takes months before other SEO work can perform.",
    impact: "High",
  },
  {
    factor: "Content production requirement",
    low: "Established site with existing content that needs optimisation. Fewer new articles needed.",
    high: "New site or content-thin site. Topical authority requires regular new articles — each costing PKR 5,000–20,000 to produce at quality.",
    impact: "High",
  },
  {
    factor: "Link building intensity",
    low: "Local business targeting neighbourhood searches. GBP and citations are primary link signals. High-DR link acquisition is minimal.",
    high: "National e-commerce or B2B company competing for high-volume keywords. Requires regular acquisition of high-DR backlinks — each costing PKR 15,000–50,000+.",
    impact: "Very High",
  },
  {
    factor: "Industry (YMYL vs standard)",
    low: "Retail, logistics, food — standard industries where content quality requirements are moderate and Google's scrutiny is normal.",
    high: "Healthcare, finance, legal — Your Money Your Life categories where Google applies the highest content quality scrutiny. E-E-A-T signals require more effort and documentation.",
    impact: "Medium",
  },
];

/* ─── Budget tiers — the honest version ─── */
const budgetTiers = [
  {
    range: "PKR 5,000 – 20,000",
    label: "Avoid entirely",
    colour: "red",
    who: "Budget aggregators, Fiverr resellers, automated tool operators",
    whatYouGet: [
      "Automated backlinks from private blog networks (PBNs)",
      "Keyword stuffing on your pages",
      "Reports showing impressions — not rankings or traffic",
      "No real SEO tools (they cannot afford Ahrefs at this price)",
      "Work outsourced to the lowest-cost provider possible",
    ],
    reality: "This price point cannot fund legitimate SEO. The economics are mathematically impossible — tool costs alone (Ahrefs PKR 27,000+/month) exceed the entire budget. What gets delivered instead is automated work that Google's Spam Brain algorithm increasingly catches and penalises. A Google manual action removing your site from search results costs more to recover from than 12 months of legitimate SEO.",
    verdict: "Do not buy this.",
  },
  {
    range: "PKR 25,000 – 45,000",
    label: "Foundational SEO",
    colour: "amber",
    who: "Freelance SEO experts, small boutique agencies, local specialists",
    whatYouGet: [
      "Full technical audit and prioritised fix list",
      "On-page optimisation of existing pages (title tags, meta, headings, internal links)",
      "Google Business Profile setup and optimisation",
      "Local citation building for Karachi directories",
      "Keyword research and mapping (not execution of content)",
      "Monthly reporting with position tracking",
      "Basic schema implementation",
    ],
    reality: "This is a genuine starting point for local Karachi businesses with low competition. A dentist in Gulshan, a restaurant in DHA, or a consultancy in Gulberg can achieve meaningful local rankings at this budget because the competition is modest. What this budget cannot fund: content production (separate cost), high-DR link building, or competitive national keyword campaigns. Expect 3–5 months for local ranking movements.",
    verdict: "Right for: local service businesses, low-competition keywords, new businesses testing SEO.",
  },
  {
    range: "PKR 60,000 – 100,000",
    label: "Growth SEO",
    colour: "blue",
    who: "Experienced SEO experts, mid-tier agencies, specialists",
    whatYouGet: [
      "Everything in foundational tier",
      "2–4 content pieces per month (articles, optimised pages)",
      "Competitor gap analysis and topical cluster planning",
      "Link acquisition (3–6 links/month from Pakistani directories and publications)",
      "Schema markup (FAQ, Review, LocalBusiness, Service types)",
      "Core Web Vitals monitoring and remediation",
      "Keyword cannibalization audit and resolution",
      "Monthly reporting with organic CTR and conversion data",
    ],
    reality: "This is the range where SEO starts compounding meaningfully for most Karachi businesses. Content production is included, which means topical authority can actually be built. Link acquisition at this tier targets domain authority 30–50 Pakistani publications — not the highest-tier placements but legitimate authority signals. Expect 4–6 months for competitive keywords to show movement, 2–3 months for long-tail and local.",
    verdict: "Right for: growing Karachi businesses, moderate competition keywords, e-commerce with 50–500 products.",
  },
  {
    range: "PKR 120,000 – 200,000",
    label: "Competitive SEO",
    colour: "green",
    who: "Senior SEO experts, specialist agencies, national campaigns",
    whatYouGet: [
      "Everything in growth tier",
      "6–10 content pieces per month across cluster topics",
      "High-DR link building (DR 50+ Pakistani publications, international placements)",
      "Full topical authority mapping with pillar + cluster architecture",
      "Technical SEO at scale (crawl budget optimisation, log file analysis)",
      "E-E-A-T signal architecture for YMYL industries",
      "AI Overview and featured snippet optimisation",
      "Competitive intelligence and strategy adjustments monthly",
    ],
    reality: "At this level, SEO is being run as a genuine business channel — not a supporting activity. High-DR link building at this tier targets Dawn.com, ProPakistani, TechJuice, and sector-specific authoritative publications. Content production at 6–10 pieces/month builds the topical depth Google rewards for competitive national keywords. This is appropriate for established Karachi businesses competing nationally, large e-commerce stores, or companies in high-competition B2B categories.",
    verdict: "Right for: national campaigns, competitive e-commerce, B2B companies, healthcare and finance.",
  },
  {
    range: "PKR 200,000+",
    label: "Enterprise SEO",
    colour: "purple",
    who: "Senior experts with enterprise track record, specialist agencies",
    whatYouGet: [
      "Everything in competitive tier",
      "International SEO for Pakistani exporters and global brands",
      "Programmatic SEO for large-scale sites (1,000+ pages)",
      "Enterprise technical SEO (JavaScript rendering, crawl at scale)",
      "10+ high-DR links/month including international publications",
      "Dedicated content team producing 15–20 pieces/month",
      "Weekly reporting and strategy calls",
      "Custom schema solutions and structured data engineering",
    ],
    reality: "Enterprise SEO is appropriate for large Pakistani businesses competing at a national or international level — exporters targeting UK, US, and GCC buyers; large e-commerce platforms; national financial services companies. At this investment level, organic search becomes a primary business channel delivering measurable revenue, not a supporting marketing activity.",
    verdict: "Right for: large exporters, national e-commerce, banks and financial institutions, enterprise B2B.",
  },
];

/* ─── Hidden costs breakdown ─── */
const hiddenCosts = [
  {
    cost: "SEO tools",
    monthly: "PKR 27,000 – 55,000",
    detail: "Ahrefs costs $99–199/month (PKR 27,000–55,000 at current exchange rates). SEMrush is similar. Screaming Frog is £200/year. Google Search Console is free. A legitimate SEO expert uses at least 3–4 paid tools. Budget providers skip them and use free alternatives that give incomplete data — meaning your campaign is flying blind.",
    avoidable: false,
  },
  {
    cost: "Content production",
    monthly: "PKR 5,000 – 20,000 per piece",
    detail: "A genuinely useful, well-researched article that can rank requires research, writing, editing, and optimisation. At PKR 5,000/piece you get adequate quality for local topics. At PKR 10,000–20,000/piece you get the depth required for competitive topics. A content strategy for a mid-tier campaign requires 4–8 articles/month — add PKR 20,000–160,000/month to the base SEO fee if content is not included.",
    avoidable: true,
  },
  {
    cost: "Link acquisition",
    monthly: "PKR 15,000 – 150,000+ per link",
    detail: "A single contextual link from a Pakistani publication with DR 40+ costs PKR 15,000–50,000. A link from Dawn.com, Geo.tv editorial, or ProPakistani costs significantly more. International links from English-language publications cost $100–500 each. Many SEO packages quote 'link building' but deliver directory submissions worth nothing. Ask specifically: which publications will links come from, and what is their domain rating?",
    avoidable: true,
  },
  {
    cost: "Technical developer work",
    monthly: "PKR 10,000 – 100,000+ (one-time or ongoing)",
    detail: "Core Web Vitals fixes, image compression, server-side caching, JavaScript rendering issues — these require developer time that is separate from an SEO expert's fee. An SEO expert diagnoses and specifies the fixes; a developer implements them. If your site has deep technical debt, budget for this separately. Some SEO packages include developer hours; most don't.",
    avoidable: true,
  },
  {
    cost: "Hosting and infrastructure",
    monthly: "Variable",
    detail: "LCP (Largest Contentful Paint) — a Core Web Vitals metric Google uses in ranking — is heavily influenced by server response time. Pakistani shared hosting producing 2–3 second server response times will prevent LCP scores from reaching Google's 'Good' threshold regardless of how much other SEO work is done. Upgrading to a VPS or CDN may be necessary for SEO to perform at full potential.",
    avoidable: true,
  },
];

/* ─── The ROI framework ─── */
const roiFramework = [
  {
    step: "01",
    title: "Calculate your current organic traffic value",
    desc: "Open Google Search Console. Find your monthly organic clicks. Then find the average CPC (cost per click) for your industry in Google Ads — this is what you would pay for the same traffic through paid search. Multiply clicks × CPC = your current organic traffic value in PKR. Most Karachi businesses discover they are already receiving PKR 50,000–500,000/month of 'free' traffic they don't account for.",
    example: "500 monthly clicks × PKR 80 average CPC = PKR 40,000/month current organic traffic value",
  },
  {
    step: "02",
    title: "Estimate your target traffic value",
    desc: "Identify your 5–10 most important target keywords. Use Google's Keyword Planner or Ahrefs to find search volume and CPC. Calculate what ranking position 1–3 for these keywords would deliver in monthly traffic — typically 25–40% of search volume for position 1. Multiply by CPC to get target organic traffic value.",
    example: "'dentist DHA Karachi' = 300 searches/month × 35% CTR = 105 clicks × PKR 200 CPC = PKR 21,000/month per keyword",
  },
  {
    step: "03",
    title: "Calculate break-even timeline",
    desc: "Monthly SEO investment ÷ (target traffic value − current traffic value) = months to break even. Most Karachi businesses reach break-even between month 4 and month 8. After break-even, every additional month of traffic is pure return — unlike paid advertising which costs the same forever.",
    example: "PKR 60,000/month SEO ÷ PKR 80,000/month incremental traffic value = 0.75 months to break even once rankings stabilise",
  },
  {
    step: "04",
    title: "Account for the compounding effect",
    desc: "Paid advertising traffic stops the moment you pause spending. SEO traffic compounds — rankings built in month 6 still deliver traffic in month 18, even if you reduce investment. A business that invests PKR 60,000/month for 12 months and then maintains at PKR 30,000/month will continue receiving the traffic value built during the investment phase for years.",
    example: "12 months × PKR 60,000 = PKR 720,000 total investment → ongoing traffic value of PKR 200,000–500,000/month for the next 3–5 years",
  },
];

/* ─── When SEO is NOT worth it ─── */
const notWorthIt = [
  {
    scenario: "You need revenue in the next 60 days",
    reason: "SEO takes 3–12 months to produce meaningful results depending on your starting position and competition. If your business has an immediate cash flow requirement, Google Ads delivers traffic the same day. Use paid search for short-term revenue and invest in SEO simultaneously for long-term cost reduction.",
  },
  {
    scenario: "Your product or service has near-zero search demand",
    reason: "Some very new product categories, hyper-niche B2B services, or culturally specific offerings have too little monthly search volume in Pakistan to justify an SEO investment. If fewer than 50 people/month search for what you sell, SEO cannot generate meaningful returns regardless of execution quality.",
  },
  {
    scenario: "Your website cannot be fixed",
    reason: "If your website is built on a platform that prevents proper technical SEO (some locked CMS, franchise-controlled sites, iFrame-heavy sites), SEO investment will underperform regardless of the expert's skill. Fix the technical foundation first.",
  },
  {
    scenario: "You are in a business that is pivoting or rebranding",
    reason: "SEO is built around your current domain, current brand name, and current keyword targets. If you are about to change your business name, domain, or core offering, SEO investment before the change will be partially wasted. Wait until the new direction is confirmed.",
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const colourClasses: Record<string, { badge: string; border: string; bg: string; text: string }> = {
  red:    { badge: "bg-red-50 text-red-700",    border: "border-red-200",    bg: "bg-red-50/40",    text: "text-red-700" },
  amber:  { badge: "bg-amber-50 text-amber-700", border: "border-amber-200", bg: "bg-amber-50/40",  text: "text-amber-700" },
  blue:   { badge: "bg-blue-50 text-blue-700",   border: "border-blue-200",  bg: "bg-blue-50/30",   text: "text-blue-700" },
  green:  { badge: "bg-green-50 text-green-700", border: "border-green-200", bg: "bg-green-50/30",  text: "text-green-700" },
  purple: { badge: "bg-purple-50 text-purple-700", border: "border-purple-200", bg: "bg-purple-50/30", text: "text-purple-700" },
};

/* ─── PAGE ─── */
const SeoExpertCostKarachi = () => (
  <Layout>
    <SeoHead
      title="How Much Does an SEO Expert Cost in Karachi? 2026 Honest Pricing Guide"
      description="Honest breakdown of SEO expert costs in Karachi — what PKR 25K, 60K, 150K, and 300K/month actually buys, hidden costs nobody mentions, an ROI framework, and when SEO is not worth it."
      canonical="https://seoexpertinkarachi.com/seo-expert-cost-karachi"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={costServiceSchema} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO expert cost guide">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-4">NG Digital · Karachi Pricing Guide 2026</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
              How Much Does an SEO Expert Cost in Karachi?
              <span className="block mt-2 text-primary text-3xl sm:text-4xl">The Honest Answer — With Real Numbers</span>
            </h1>
            <p className="text-lg text-body mb-5">
              Most Pakistani SEO providers either hide their prices entirely or quote a number with zero explanation of what it buys. This guide does neither. It breaks down exactly what each budget tier delivers, what the hidden costs are that nobody mentions upfront, how to calculate your return on investment before committing, and — importantly — when SEO is not the right investment for your business at all.
            </p>
            <p className="text-base text-body mb-5">
              This is written by <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link>, an <Link to="/" className="text-primary hover:underline">SEO expert in Karachi</Link> with over 10 years of experience and verifiable results. The numbers below are real — not aspirational, not padded, not designed to make any single price point look attractive.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">Quick answer for people in a hurry</p>
                  <p className="text-sm text-body">Legitimate SEO in Karachi costs <strong className="text-heading">PKR 25,000 – 300,000+ per month</strong> depending on keyword competition, website condition, and what work is actually included. Anything below PKR 20,000/month cannot fund real SEO — it funds the illusion of SEO. The rest of this page explains why, and how to calculate whether any specific number makes sense for your business.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {["No packages being sold here", "Real numbers from real campaigns", "Includes the costs nobody mentions", "When to say no to SEO"].map(t => (
                <span key={t} className="pill">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. WHAT DRIVES SEO COST — the why before the numbers ══ */}
      <section className="section-padding surface-sunken" aria-label="What drives SEO cost">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Why the Price Varies</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Why Does SEO Cost Different Amounts? — The Five Factors That Drive the Price
            </h2>
            <p className="text-body mb-8">
              Before looking at price ranges, you need to understand what the price is actually paying for. SEO is not one activity — it is a bundle of five distinct activities, each with its own cost structure. When an SEO provider quotes you a monthly fee, they are implicitly deciding how much of each activity to include. Cheap SEO means skipping most of them. Here is what each factor actually costs and how it affects your total.
            </p>
            <div className="space-y-4">
              {costFactors.map((f, i) => (
                <div key={f.factor} className="rounded-xl border bg-card overflow-hidden">
                  <div className="flex items-center gap-3 px-5 py-3 border-b bg-card">
                    <span className="text-xs font-mono font-bold text-primary">0{i+1}</span>
                    <h3 className="font-semibold text-heading text-sm">{f.factor}</h3>
                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium ${f.impact === "Very High" ? "bg-red-50 text-red-700" : f.impact === "High" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>
                      Impact: {f.impact}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-2">Lower cost situation</p>
                      <p className="text-sm text-body leading-relaxed">{f.low}</p>
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-2">Higher cost situation</p>
                      <p className="text-sm text-body leading-relaxed">{f.high}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. BUDGET TIERS — the core section ══ */}
      <section className="section-padding" aria-label="SEO budget tiers Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">The Budget Tiers</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Each Budget Actually Buys — No Sugarcoating
            </h2>
            <p className="text-body">
              These ranges are based on what is actually possible to deliver at each price point — tool costs, time, and real market rates for link acquisition and content. The verdict on each tier is honest. Some are not recommended at all.
            </p>
          </div>
          <div className="space-y-6 max-w-4xl mx-auto">
            {budgetTiers.map(tier => {
              const c = colourClasses[tier.colour];
              return (
                <div key={tier.range} className={`rounded-xl border-2 ${c.border} ${c.bg} overflow-hidden`}>
                  {/* Header */}
                  <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-current/10">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xl font-bold text-heading">{tier.range}</span>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${c.badge}`}>{tier.label}</span>
                      </div>
                      <p className="text-xs text-subtle mt-1">Typically offered by: {tier.who}</p>
                    </div>
                  </div>
                  {/* Body */}
                  <div className="p-6 grid sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">What is included at this price</p>
                      <ul className="space-y-2">
                        {tier.whatYouGet.map(item => (
                          <li key={item} className="flex items-start gap-2">
                            {tier.colour === "red"
                              ? <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                              : <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                            }
                            <span className="text-sm text-body">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">The reality</p>
                        <p className="text-sm text-body leading-relaxed">{tier.reality}</p>
                      </div>
                      <div className={`rounded-lg p-3 border ${c.border}`}>
                        <p className={`text-xs font-bold ${c.text}`}>Verdict: {tier.verdict}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="max-w-4xl mx-auto mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
            <p className="text-sm text-body">
              <strong className="text-heading">Note on these ranges:</strong> These represent what a single freelance SEO expert or small agency charges. A large agency with multiple account managers, offices, and overhead will charge more for equivalent work — the additional cost covers their structure, not additional value to your campaign. <Link to="/" className="text-primary hover:underline font-semibold">Direct engagement with Naveed Ganatra</Link> delivers senior-level execution without agency overhead.
            </p>
          </div>
        </div>
      </section>

      {/* ══ 4. HIDDEN COSTS — the section nobody else writes ══ */}
      <section className="section-padding surface-sunken" aria-label="Hidden costs of SEO">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">What Nobody Mentions</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              The Hidden Costs of SEO That Most Providers Don't Mention Upfront
            </h2>
            <p className="text-body mb-8">
              The monthly retainer is not your total SEO cost. Most proposals quote a headline fee and bury or omit the additional expenses that make SEO work. Here is what to ask about before signing anything.
            </p>
            <div className="space-y-4">
              {hiddenCosts.map(hc => (
                <div key={hc.cost} className="metric-card">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-semibold text-heading text-sm">{hc.cost}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-bold text-primary">{hc.monthly}</span>
                      {hc.avoidable
                        ? <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">Sometimes separate</span>
                        : <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full">Always a cost</span>
                      }
                    </div>
                  </div>
                  <p className="text-sm text-body leading-relaxed">{hc.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/40 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">How to protect yourself</p>
                  <p className="text-sm text-body">Before signing an SEO contract, ask: "What SEO tools are you using for this campaign and who pays for them? Is content production included in this fee or separate? How many links will you build per month and from which publications specifically?" Any provider unwilling to answer these questions clearly is hiding something. Full proposals from NG Digital answer all three questions in writing before any engagement begins.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. ROI FRAMEWORK ══ */}
      <section className="section-padding" aria-label="SEO ROI framework Pakistan">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Calculate Your Return</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How to Calculate Whether SEO is Worth It for Your Business — Before Spending a Rupee
            </h2>
            <p className="text-body">
              Do this four-step calculation before evaluating any SEO proposal. It tells you the maximum rational investment for your business and the expected break-even timeline. The calculation takes about 20 minutes with access to Google Search Console and the Keyword Planner.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {roiFramework.map(step => (
              <div key={step.step} className="metric-card relative overflow-hidden flex flex-col">
                <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{step.step}</div>
                <span className="text-xs font-mono font-bold text-primary mb-2 block">{step.step}</span>
                <h3 className="font-semibold text-heading mb-3 text-sm pr-8">{step.title}</h3>
                <p className="text-sm text-body mb-4 flex-1 leading-relaxed">{step.desc}</p>
                <div className="rounded-lg bg-primary/5 border border-primary/15 p-3 mt-auto">
                  <p className="text-xs text-subtle font-medium mb-1">Example</p>
                  <p className="text-xs text-body font-mono leading-relaxed">{step.example}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="max-w-4xl mx-auto mt-6">
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-heading mb-2 text-base">The compounding advantage of SEO over paid advertising</h3>
              <p className="text-sm text-body max-w-2xl mx-auto">A Google Ads campaign stops generating traffic the moment you pause spending. An SEO campaign builds an asset — organic rankings that continue delivering traffic and leads for months or years after the investment was made. Link equity accumulated through consistent link building does not disappear when you pause. Topical authority built through content clusters continues to signal relevance for your target search intent categories long after the content is published. A business that invests PKR 60,000/month in SEO for 12 months and then maintains at PKR 25,000/month will continue receiving the traffic value built during the investment phase indefinitely. This compounding effect is what makes SEO's true ROI so much higher than the simple monthly numbers suggest.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 6. WHY CHEAP SEO IS DANGEROUS ══ */}
      <section className="section-padding surface-sunken" aria-label="Why cheap SEO is dangerous">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Low-Price Trap</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Why PKR 5,000/Month SEO Costs You More Than PKR 150,000/Month SEO
            </h2>
            <div className="space-y-5 text-body">
              <p>
                This is counterintuitive so it needs explaining carefully. When a business hires a PKR 5,000/month SEO provider, they typically receive one of three things: nothing meaningful (the provider produces reports that show activity without results), automated backlink schemes that generate hundreds of low-quality links, or keyword stuffing on the website. Any of these three outcomes can be harmless — or catastrophic.
              </p>
              <p>
                Google's algorithms have two primary defence systems against low-quality SEO. <strong className="text-heading">SpamBrain</strong> — Google's AI-powered spam detection — identifies unnatural link patterns and automatically reduces the authority value of those links, eventually making them actively harmful. <strong className="text-heading">Manual actions</strong> — applied by Google's human review teams — remove pages or entire sites from Google's search index when patterns of manipulative SEO are identified. A manual action is not a temporary ranking drop. It is a formal notification that your site has been penalised and removed from search results until you request reconsideration.
              </p>
              <p>
                Recovering from a Google manual action requires: identifying every manipulative link (using Ahrefs or GSC), disavowing them in a file submitted to Google, auditing all on-site content, submitting a detailed reconsideration request, and waiting weeks or months for Google to review it. The total cost of this recovery process — consultant time, tool costs, lost organic traffic revenue during the penalty period — typically ranges from PKR 150,000 to PKR 500,000. That is 30–100 months of the PKR 5,000 savings that caused the problem.
              </p>
              <div className="rounded-xl border border-red-200 bg-red-50/40 p-5">
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-heading text-sm mb-2">The real cost calculation of cheap SEO</p>
                    <p className="text-sm text-body">12 months × PKR 5,000 = PKR 60,000 spent → Manual action penalty → PKR 200,000–500,000 to recover → 6–18 months of lost organic traffic revenue. The PKR 60,000 "saving" costs PKR 260,000–560,000 in total. Every time. <Link to="/how-to-hire-seo-expert-karachi" className="text-primary hover:underline font-semibold">The hiring guide explains what to look for instead →</Link></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. WHEN SEO IS NOT WORTH IT — honest counterpoint ══ */}
      <section className="section-padding" aria-label="When SEO is not the right investment">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Honest Counterpoint</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Four Situations Where SEO is Not Worth the Investment Right Now
            </h2>
            <p className="text-body mb-8">
              An SEO expert who tells every prospective client that SEO is the right move is not advising you — they are selling to you. Here are the situations where the honest answer is: invest elsewhere first, or instead.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {notWorthIt.map((item, i) => (
                <div key={item.scenario} className="metric-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center shrink-0 text-xs font-bold text-amber-700">{i+1}</div>
                    <h3 className="font-semibold text-heading text-sm">{item.scenario}</h3>
                  </div>
                  <p className="text-sm text-body leading-relaxed">{item.reason}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">If none of these apply to your business:</strong> SEO is likely worth investing in. The next step is a free consultation to assess your specific keyword opportunity, competitive landscape, and realistic timeline before any financial commitment. <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">WhatsApp to book that consultation →</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 8. FAQ ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO cost FAQ Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Common Questions About SEO Expert Costs in Karachi
            </h2>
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

      {/* ══ 9. CROSS-LINKS — internal authority pass to pillar ══ */}
      <section className="section-padding" aria-label="Related SEO resources">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Next Steps</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">
              Now You Know the Cost — Here is What to Do Next
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: "Get a Free Consultation", href: "https://wa.me/923232877850", external: true, sub: "Talk through your specific situation and get a real quote", cta: true },
                { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "What to look for, what to ask, and red flags to avoid" },
                { label: "Freelance vs Agency", href: "/freelance-seo-expert-karachi", sub: "Which model fits your budget" },
                { label: "SEO Consulting", href: "/seo-consulting", sub: "Advisory and direction without execution" },
                { label: "Credentials & Verification", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually mean" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full-team agency service" },
                { label: "View SEO Packages", href: "/seo-packages", sub: "Specific monthly packages with itemised deliverables" },
              ].map(l => (
                l.external ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`metric-card text-center group flex flex-col items-center ${l.cta ? "border-primary/30 bg-primary/5" : ""}`}>
                    <p className={`font-semibold text-xs group-hover:text-primary transition-colors mb-1 ${l.cta ? "text-primary" : "text-heading"}`}>{l.label}</p>
                    <p className="text-xs text-subtle">{l.sub}</p>
                  </a>
                ) : (
                  <Link key={l.label} to={l.href} className="metric-card text-center group flex flex-col items-center">
                    <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                    <p className="text-xs text-subtle">{l.sub}</p>
                  </Link>
                )
              ))}
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-center">
              <p className="text-sm text-body">
                <strong className="text-heading">The most important page on this site for your decision:</strong>{" "}
                The <Link to="/" className="text-primary font-semibold hover:underline">SEO Expert in Karachi</Link> page — which explains who Naveed Ganatra is, what methodology is used, and shows verifiable case study results with Search Console data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Ready for a Real Quote — Not a Template Price?" />
    </main>
  </Layout>
);

export default SeoExpertCostKarachi;
