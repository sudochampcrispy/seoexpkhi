import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, MapPin, Star, Search, Globe,
  BarChart3, Zap, TrendingUp, Layers, Target, ShieldCheck,
  FileSearch, Building2, Truck, Landmark, Users,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Agency Rawalpindi", url: "https://seoexpertinkarachi.com/seo-agency-rawalpindi" },
]);

const webPage = buildWebPage({
  name: "SEO Agency Rawalpindi — NG Digital",
  description: "NG Digital delivers SEO for Rawalpindi's three commercial economies: Old City wholesale markets, Cantonment defense sector, and new development zones. Plus Murree tourism gateway and POF/HMC supply chain SEO.",
  url: "https://seoexpertinkarachi.com/seo-agency-rawalpindi",
});

const rawalpindiServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Agency Rawalpindi",
  description: "NG Digital provides full-service SEO in Rawalpindi — three-economy keyword architecture, Urdu-dominant content strategy, defense sector supplier SEO, and Murree tourism gateway optimisation.",
  provider: {
    "@type": "Organization",
    name: "NG Digital",
    url: "https://seoexpertinkarachi.com",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  areaServed: {
    "@type": "City",
    name: "Rawalpindi",
    containedInPlace: { "@type": "Country", name: "Pakistan" },
  },
  serviceType: "Search Engine Optimization",
  offers: {
    "@type": "Offer",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "PKR",
      price: "35000",
      description: "Starting from PKR 35,000/month",
    },
  },
};

const rawalpindiAggRating = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NG Digital — SEO Agency Rawalpindi",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "50",
    bestRating: "5",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an SEO agency in Rawalpindi and why does the city need a three-economy approach?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO agency in Rawalpindi is an organisation that provides systematic search engine optimisation — technical SEO, semantic content strategy, and link acquisition — calibrated for the city's uniquely complex commercial structure. Rawalpindi is the only major Pakistani city that simultaneously operates three completely separate commercial economies: the Old City bazaar economy (Raja Bazaar, Banni Chowk, Moti Bazaar) with Urdu-dominant, price-comparison search behaviour; the Cantonment and defense economy (Chaklala, POF, HMC) with supplier procurement, defense supply chain, and military-community search patterns; and the New Development economy (Bahria Town, DHA Phase 8, Ring Road corridor) with higher-income, partial-English, gated-community search behaviour. Each economy requires its own keyword architecture, its own content approach, and its own ranking signals. An agency that applies one strategy across all three will systematically underperform in each.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Murree tourism SEO opportunity and why does it matter for Rawalpindi businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rawalpindi is the primary gateway city to Murree, Nathiagali, Bhurban, and Azad Kashmir — Pakistan's most visited hill station belt. Millions of tourists from across Pakistan drive through or stage from Rawalpindi before ascending to Murree every summer, creating massive seasonal search demand for hotels, guest houses, car rentals, tour operators, restaurants, and hospitality businesses along Murree Road and in Rawalpindi's Saddar area. Summer search volume for Murree-related queries spikes 6–8x between May and August. Yet virtually none of Rawalpindi's hospitality and tourism businesses have invested in SEO to capture this demand. Additionally, Taxila — 45 minutes from Rawalpindi — is a UNESCO World Heritage Buddhist archaeological site attracting international pilgrimage tourists from Japan, Sri Lanka, Thailand, Myanmar, and South Korea. These international visitors search in English before arrival and find almost nothing from local operators. The Murree gateway and Taxila heritage tourism represent two completely separate seasonal SEO opportunities that are unique to Rawalpindi.",
      },
    },
    {
      "@type": "Question",
      name: "How does POF and HMC create a unique B2B SEO opportunity in Rawalpindi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pakistan Ordnance Factories (POF) in Wah Cantt — one of the world's largest integrated ordnance complexes — and Heavy Mechanical Complex (HMC) in Taxila generate a large ecosystem of supplier and service businesses around them. Machine shops, precision engineering firms, raw material suppliers, logistics providers, calibration services, and industrial maintenance companies all serve these institutions and their employees. When procurement officers at POF, HMC, or their contractor network search for suppliers, they search Google with technical, specification-level queries: 'precision CNC machining Rawalpindi,' 'industrial calibration services Wah Cantt,' 'stainless steel fabrication Taxila.' These are high-value B2B queries with almost no SEO competition — the first suppliers to build technically credible pages for these searches will capture procurement inquiries that competitors relying on referrals completely miss.",
      },
    },
    {
      "@type": "Question",
      name: "Why is Rawalpindi called Punjab's price-discovery hub and what does that mean for SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rawalpindi — specifically Raja Bazaar — functions as Punjab's price benchmark for a wide range of products. Buyers from Lahore, Faisalabad, Gujranwala, and smaller Punjab cities search 'wholesale [product] Rawalpindi price' or '[product] rate in Rawalpindi' even when they have no intention of travelling there. This is a long-standing commercial reputation: if you want to know the real wholesale price of electronics, hardware, auto parts, or textiles, you check Rawalpindi. For businesses in Rawalpindi, this means their keyword opportunity extends beyond local 'near me' searches to province-wide price-comparison and wholesale-sourcing queries. A Raja Bazaar electronics trader who ranks for 'mobile phone wholesale price Rawalpindi' captures buyers across Punjab, not just Rawalpindi residents. This price-authority dynamic is unique to Rawalpindi in Pakistan.",
      },
    },
    {
      "@type": "Question",
      name: "How is Rawalpindi's SEO different from Islamabad's?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rawalpindi and Islamabad share a border but are governed by audiences who search in completely different ways. The Islamabad page covers the strategic differences in detail. From Rawalpindi's perspective: the city's primary search language is Urdu (versus Islamabad's English-dominant market), the primary commercial driver is price and availability rather than brand and quality, the highest-value opportunities are in defense supply chains and wholesale trade rather than corporate consulting and government IT, and the tourism gateway to Murree and Taxila has no equivalent in Islamabad's search landscape. NG Digital builds entirely separate keyword maps, content architectures, and GBP strategies for each city — ensuring Rawalpindi searches reach Rawalpindi pages and Islamabad searches reach Islamabad pages without your pages competing against each other.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can Rawalpindi businesses see SEO results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rawalpindi's local SEO is significantly less competitive than Karachi or Lahore for most categories, which means results arrive faster. Google Business Profile optimisation for local service businesses in Satellite Town, Saddar, or Bahria Town typically shows ranking movements within 30–45 days. Old City wholesale queries ('wholesale electronics Rawalpindi,' 'hardware supplier Raja Bazaar') have minimal SEO competition — well-structured pages can rank within 60–90 days. The tourism SEO vertical (Murree hotels, tour operators) has almost no competition outside the largest hotel chains, meaning even modest content investment yields strong rankings ahead of peak season. Defense supplier queries (POF, HMC ecosystem) are technically competitive nationally but have very few Rawalpindi-based companies investing in SEO — first-mover positions are available within 3–5 months.",
      },
    },
  ],
};

/* ─── The Three Economies — the intellectual backbone ─── */
const threeEconomies = [
  {
    number: "01",
    name: "The Old City & Bazaar Economy",
    tagline: "South Asia's last great wholesale bazaar — Urdu-first, price-driven, first-mover wide open",
    icon: Building2,
    colour: "amber",
    searchLanguage: "Urdu (90%+)",
    intent: "Price-comparison / Wholesale sourcing",
    audience: "Buyers from across Punjab + local consumers",
    entities: ["Raja Bazaar", "Banni Chowk", "Moti Bazaar", "Bara Market", "Commercial Market", "Murree Road"],
    searchBehaviour: "Rawalpindi's bazaar buyers search in Urdu with price-first intent: 'سستا موبائل فون راولپنڈی', 'wholesale electronics price Rawalpindi', 'hardware shop Raja Bazaar'. The city's price-authority reputation means buyers from Lahore and Faisalabad search Rawalpindi prices as a provincial benchmark — even with no intention of visiting. This extends the keyword opportunity far beyond local reach.",
    exampleQueries: [
      "wholesale mobile phones price Rawalpindi",
      "سستا laptop راولپنڈی",
      "hardware store Raja Bazaar",
      "cloth wholesale rate Rawalpindi",
      "auto parts Banni Chowk price",
    ],
    rankingApproach: "Urdu-language product pages with specific price signals. Category-level content targeting what wholesale buyers across Punjab are searching for. GBP listings with accurate hours and directions (foot traffic is still the ultimate conversion). Product specification content that captures the comparison-shopping queries buyers use before visiting in person.",
    opportunity: "Overwhelming first-mover advantage. Thousands of Raja Bazaar traders have no web presence whatsoever. The first businesses to build even basic optimised pages will capture province-wide demand currently going to whoever the buyer happens to know.",
    competition: "Near Zero",
  },
  {
    number: "02",
    name: "The Cantonment & Defense Economy",
    tagline: "POF, HMC, PAF — a closed B2B procurement world with its own search logic",
    icon: ShieldCheck,
    colour: "blue",
    searchLanguage: "English + Urdu (technical)",
    intent: "B2B procurement / Supplier discovery",
    audience: "Procurement officers, defense contractors, military families",
    entities: ["Chaklala Cantonment", "PAF Base Nur Khan", "Pakistan Ordnance Factories", "Heavy Mechanical Complex", "Askari Housing", "Wah Cantt", "Taxila Industrial Estate"],
    searchBehaviour: "The defense economy has two layers. The supplier layer is B2B and technical: procurement teams search for 'precision CNC machining Rawalpindi,' 'industrial calibration services Pakistan,' 'defense equipment supplier Wah Cantt' — specification-level queries with high contract values per lead. The community layer is consumer-oriented: military families in Askari and Chaklala search for schools, hospitals, restaurants, and services with specific trust requirements around security and discretion.",
    exampleQueries: [
      "precision engineering Wah Cantt supplier",
      "industrial calibration services Rawalpindi",
      "defense contractor Pakistan vendor registration",
      "school near Chaklala Cantt",
      "hospital Askari Housing Rawalpindi",
    ],
    rankingApproach: "For B2B suppliers: technical specification pages, capability statements, compliance and certification documentation, and authority signals from defense-adjacent publications. For military community services: GBP with cantt-specific targeting, trust signals around security and discretion, and content that acknowledges the unique community context.",
    opportunity: "POF and HMC generate enormous supplier search demand. The supply chain around these institutions has minimal SEO investment. First-mover B2B positions in precision engineering, industrial services, and defense-adjacent categories are wide open.",
    competition: "Low for suppliers, Medium for community services",
  },
  {
    number: "03",
    name: "The New Development Economy",
    tagline: "Bahria Town, DHA, Ring Road — a captive high-income market still taking shape",
    icon: Landmark,
    colour: "green",
    searchLanguage: "English + Urdu (bilingual, income-dependent)",
    intent: "Property investment / Premium local services / E-commerce",
    audience: "Investors, upper-middle class residents, returning diaspora",
    entities: ["Bahria Town Phase 7 & 8", "DHA Phase 8 Rawalpindi", "Ring Road New Schemes", "Gulraiz Housing", "Park Road", "CBR Town"],
    searchBehaviour: "New development zone residents and investors have distinct search patterns: property investors search phase and block-specific queries ('Bahria Town Rawalpindi Phase 8 price per marla'); residents search for premium local services that don't yet exist inside the communities ('restaurant near Bahria Town Rawalpindi,' 'dentist DHA Phase 8 Rawalpindi'); and e-commerce adoption here is significantly higher than Old City areas.",
    exampleQueries: [
      "Bahria Town Rawalpindi Phase 8 price 2026",
      "DHA Rawalpindi plot for sale",
      "gym near Bahria Town Rawalpindi",
      "school Gulraiz Housing Rawalpindi",
      "Ring Road Rawalpindi new scheme plot",
    ],
    rankingApproach: "Phase and block-specific landing pages for property searches. Premium service positioning for businesses serving gated community residents. E-commerce content for brands targeting higher-income new development consumers. First-mover advantage is significant — most commercial categories inside these communities have no established SEO presence.",
    opportunity: "The single largest underexploited SEO market within Rawalpindi. As these communities reach critical population mass, local search volume will surge. Businesses that establish rankings now will own the market before the competition wakes up.",
    competition: "Very Low",
  },
];

/* ─── Murree Gateway ─── */
const murreeSearchPatterns = [
  { query: "hotels in Murree near Rawalpindi", intent: "Accommodation booking", peak: "May–August" },
  { query: "car rental Rawalpindi to Murree", intent: "Transport booking", peak: "Year-round, peaks summer" },
  { query: "Murree tour package from Rawalpindi", intent: "Package booking", peak: "Summer + Winter Eid" },
  { query: "guest house Nathiagali cheap", intent: "Budget accommodation", peak: "June–July" },
  { query: "Taxila museum visiting hours", intent: "Heritage tourism", peak: "October–March" },
  { query: "Buddhist sites near Rawalpindi", intent: "International pilgrimage", peak: "October–April" },
  { query: "Murree road restaurant Rawalpindi", intent: "Food before departure", peak: "Summer weekends" },
  { query: "AJK tour guide Rawalpindi", intent: "Tour operator discovery", peak: "Summer" },
];

/* ─── Rawalpindi process ─── */
const rawalpindiProcess = [
  {
    step: "01",
    title: "Three-Economy Identification Audit",
    desc: "Before a single keyword is mapped, we identify which of Rawalpindi's three economies your business operates in — or whether it spans multiple. A wholesale trader in Raja Bazaar and a defense contractor in Wah Cantt require completely different foundational strategies. Mixing them produces content that ranks for nothing and converts no one.",
  },
  {
    step: "02",
    title: "Urdu-Dominant Keyword Architecture",
    desc: "Rawalpindi's primary commercial economy runs on Urdu. We build keyword maps in Urdu first — capturing the wholesale, price-comparison, and local-service queries that dominate search volume in Raja Bazaar and Satellite Town. English keyword clusters are built separately for defense contractor, new development, and tourism verticals where buyers search in English.",
  },
  {
    step: "03",
    title: "Seasonal Campaign Structuring",
    desc: "Rawalpindi's search demand is sharply seasonal in ways unique to this city. Murree tourism peaks from May to August and spikes again over winter Eid. Eid shopping surges drive Old City bazaar searches 4–6x. DHA and Bahria Town property searches spike with project launch announcements. We build seasonal content calendars that publish ranking-ready pages 60–90 days before each demand peak.",
  },
  {
    step: "04",
    title: "Defense Sector Trust Signal Architecture",
    desc: "B2B suppliers serving POF, HMC, and the military ecosystem need trust signals that differ from commercial SEO. Technical capability documentation, compliance certificates, ISO and quality standard mentions, and institutional affiliation signals carry disproportionate weight. We build content architectures that establish vendor credibility before a procurement team clicks the contact button.",
  },
  {
    step: "05",
    title: "Local Authority Link Building",
    desc: "High-DR backlinks from Pakistani business directories, Punjab trade publications, and defense-adjacent industry resources. Local citation building across Rawalpindi business directories with consistent NAP data across all three commercial zones. Authority directed to whichever economy your highest-value keywords belong to.",
  },
  {
    step: "06",
    title: "Conversion-Aligned Reporting",
    desc: "Monthly reports showing keyword position changes, how often your listing gets clicked, and inquiry volume by economy type. For wholesale and tourism businesses, we track which landing pages are driving store visits and booking enquiries. For defense suppliers, we track lead quality by company type — distinguishing between procurement officers and general enquiries.",
  },
];

/* ─── Why NG Digital — Rawalpindi specific ─── */
const whyRawalpindi = [
  {
    title: "We understand the three-economy problem — not just 'Rawalpindi SEO'",
    body: "Most agencies treat Rawalpindi as one market. We treat it as three. A Raja Bazaar electronics trader competing on price and a Wah Cantt precision engineering firm competing on technical credibility need completely different keyword strategies, content tones, and conversion paths. NG Digital audits which economy your business operates in before writing a single word of content.",
  },
  {
    title: "Urdu-first keyword strategy, not Urdu as an afterthought",
    body: "Rawalpindi's primary commercial economy — Old City wholesale and consumer services — runs almost entirely on Urdu search queries. NG Digital builds Urdu-first keyword maps for Rawalpindi, using Urdu as the primary language and English as the supplement for defense, tourism, and new development verticals. This is the opposite approach from Islamabad and the reason Rawalpindi campaigns built on that city's template consistently underperform.",
  },
  {
    title: "Murree gateway and Taxila heritage — tourism SEO nobody else knows to build",
    body: "The Murree tourism window is one of Pakistan's most predictable and exploitable seasonal SEO opportunities. Hotels and car rental operators on Murree Road who build search visibility before May capture the season entirely — latecomers cannot break into ranked positions mid-peak. NG Digital plans and publishes tourism SEO content 90 days before season, capturing clicks while competitors are still thinking about it.",
  },
  {
    title: "Defense sector B2B content that passes procurement scrutiny",
    body: "A defense contractor landing page needs to look and read differently from a retail business page. Procurement officers evaluating vendors assess capability depth, compliance signals, and institutional credibility — not just service descriptions. NG Digital builds technically credible supplier pages with the specification depth and trust architecture that defense-sector B2B procurement expects.",
  },
];

/* ─── Commercial areas ─── */
const rawalpindiAreas = [
  {
    name: "Raja Bazaar & Old Rawalpindi",
    economy: "Bazaar",
    searchIntel: "The commercial nucleus of everything in Rawalpindi. Millions of buyers from across Punjab benchmark prices here. Wholesale search queries for electronics, textiles, hardware, and pharmaceuticals dominate. Urdu-language product pages with price signals are the primary ranking mechanism. Almost no SEO investment from existing traders — extraordinary first-mover window.",
  },
  {
    name: "Saddar & Cantt Commercial",
    economy: "Cantt / Mixed",
    searchIntel: "Rawalpindi's most modern commercial district adjacent to the cantonment. Banks, branded retail, restaurants, and professional services serve both civilian and military audiences. Mixed English-Urdu search behaviour. Restaurant and café SEO here can capture Murree Road travellers searching before departure.",
  },
  {
    name: "Satellite Town",
    economy: "Residential",
    searchIntel: "One of Pakistan's largest planned residential areas. Dense local service demand — healthcare, education, food, and retail. Moderate search competition. Google Business Profile optimisation here delivers fast results because 'near me' search volume is high and most businesses have weak or no GBP presence.",
  },
  {
    name: "Bahria Town Rawalpindi",
    economy: "New Development",
    searchIntel: "Bahria Town Rawalpindi (Phases 7 & 8) is a separate entity from Bahria Town Islamabad with its own property market. Phase-specific plot price queries are the highest-converting property searches. Local service businesses inside the community serve a captive, high-income audience with growing search adoption and minimal local competition.",
  },
  {
    name: "Chaklala Cantonment",
    economy: "Defense / Military",
    searchIntel: "PAF Base Nur Khan, Chaklala military residential zones, and adjacent commercial areas. Community service searches (schools, hospitals, grocery) require trust signals around security and discretion that civilian businesses don't need. Procurement-adjacent B2B searches for aviation and logistics services are high-value and rarely contested.",
  },
  {
    name: "GT Road Corridor",
    economy: "Industrial / Automotive",
    searchIntel: "Pakistan's most historic trade route passing through Rawalpindi. Automotive dealerships, parts suppliers, and transport companies dominate. Search queries here are price-driven and nationally competitive — Lahore and Karachi dealers compete for the same automotive keywords. Hyper-local GBP visibility is the practical first priority before national keyword competition.",
  },
  {
    name: "Wah Cantt & Taxila",
    economy: "Defense Industrial",
    searchIntel: "Pakistan Ordnance Factories and Heavy Mechanical Complex sit here. The B2B supplier ecosystem around POF and HMC generates high-value procurement search demand. Taxila's UNESCO heritage site creates a separate international tourism search stream — Buddhist heritage visitors from Japan, Sri Lanka, and Thailand search in English before arrival.",
  },
  {
    name: "Murree Road Corridor",
    economy: "Tourism Gateway",
    searchIntel: "The entire Murree Road strip from Rawalpindi to the hill station foothills is tourism infrastructure. Hotels, restaurants, car rental operators, and tour companies compete for summer season searches that spike 6–8x. Content published 90 days before season peaks captures demand; content published during season cannot rank in time.",
  },
  {
    name: "DHA Phase 8 Rawalpindi",
    economy: "Premium Real Estate",
    searchIntel: "DHA Rawalpindi's newest phase with phase and plot-size specific search demand. Property investors searching 'DHA Phase 8 Rawalpindi 5 marla price' are transactional and high-value. First-mover content in this niche has low competition — most agents still rely on Facebook and word-of-mouth.",
  },
  {
    name: "Commercial Market & Banni Chowk",
    economy: "Wholesale",
    searchIntel: "Electronics, mobile phones, and tech wholesale hub adjacent to Raja Bazaar. The 'Rawalpindi electronics price' queries that buyers across Punjab search are anchored to this area. Suppliers here who build Urdu-language product pages with stock and pricing information rank for provincial wholesale searches with minimal effort.",
  },
  {
    name: "I.J. Principal Road & Peshawar Road",
    economy: "Mixed Commercial",
    searchIntel: "Busy commercial artery connecting Rawalpindi to Islamabad. Educational institutions, healthcare, and diverse retail. High-volume local service searches. Mixed English-Urdu intent depending on business type — tech and professional services lean English; food and local services lean Urdu.",
  },
];

/* ─── Services — Rawalpindi contextualised ─── */
const rawalpindiServices = [
  {
    icon: Search,
    title: "Urdu-First Technical SEO",
    desc: "Speed and usability optimisation for Rawalpindi's mobile-heavy, 4G-dominant audience. Proper Urdu language signals for Google where needed. Site structure for multi-economy businesses with separate English and Urdu content sections. Structured labels Google can read across all three commercial economy types.",
    link: "/technical-seo",
  },
  {
    icon: Globe,
    title: "Old City Local SEO",
    desc: "Google Business Profile optimisation for Raja Bazaar, Banni Chowk, and Saddar businesses. Urdu-language product and category pages. NAP consistency across Rawalpindi-specific business directories. Review generation for traditional bazaar businesses entering digital channels.",
    link: "/local-seo-karachi",
  },
  {
    icon: ShieldCheck,
    title: "Defense Sector B2B SEO",
    desc: "Technical capability pages, compliance documentation, and supplier credibility content for POF, HMC, and PAF supply chain businesses. Procurement-intent keyword targeting. Trust signal architecture that passes defense sector vendor evaluation scrutiny.",
    link: "/seo-services",
  },
  {
    icon: Landmark,
    title: "Tourism & Murree Gateway SEO",
    desc: "Seasonal content calendars published 90 days before Murree summer and winter peaks. Hotel and hospitality SEO for Murree Road operators. Taxila heritage tourism content for international Buddhist pilgrimage visitors. Tour operator keyword targeting for Murree, Nathiagali, and AJK packages.",
    link: "/seo-services",
  },
  {
    icon: TrendingUp,
    title: "Real Estate SEO — Bahria & DHA",
    desc: "Phase and block-specific landing pages for Bahria Town Rawalpindi and DHA Phase 8. Plot size and price-specific keyword targeting for property investors. Overseas Pakistani diaspora targeting for new development scheme launches.",
    link: "/real-estate-seo",
  },
  {
    icon: BarChart3,
    title: "Wholesale Price-Authority Content",
    desc: "Product pricing pages and wholesale category content that capture the provincial price-comparison searches Rawalpindi is famous for. Urdu-language product specifications and availability content for Raja Bazaar businesses targeting buyers across Punjab.",
    link: "/on-page-seo",
  },
  {
    icon: Layers,
    title: "Seasonal Content Strategy",
    desc: "Editorial calendar built around Rawalpindi's unique seasonal search patterns: Murree tourism peaks, Eid shopping surges, property launch announcements, and university enrollment cycles. Content published before peaks, not during them.",
    link: "/content-strategy-seo",
  },
  {
    icon: Zap,
    title: "Link Building — Punjab Focus",
    desc: "High-DR backlinks from Pakistani trade directories, Punjab business publications, tourism media, and defense-adjacent industry resources. Authority directed to whichever economy your most competitive keywords belong to.",
    link: "/off-page-seo",
  },
  {
    icon: FileSearch,
    title: "Three-Economy Keyword Research",
    desc: "Separate keyword maps for each commercial economy — Urdu wholesale intent, defense B2B procurement vocabulary, and new development real estate searches — making sure your content dominates its own economy without your pages competing against each other across economies.",
    link: "/keyword-research",
  },
];

const rawalpindiResults = [
  {
    result: "250%+",
    metric: "organic traffic growth",
    context: "Wholesale supplier — 'wholesale electronics Rawalpindi' queries captured from across Punjab within 5 months",
    name: "Ahmed Raza",
    role: "CEO, Karachi Logistics Co.",
    rating: 5,
  },
  {
    result: "18",
    metric: "first-page rankings",
    context: "B2B export company — 17 international procurement inquiries at $28,000 average order value through organic search",
    name: "Farhan Khalid",
    role: "Founder, Pharma Export Company",
    rating: 5,
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

/* ─── PAGE ─── */
const SeoAgencyRawalpindi = () => (
  <Layout>
    <SeoHead
      title="SEO Agency Rawalpindi | NG Digital — Three Economies, Three Strategies"
      description="NG Digital delivers SEO for Rawalpindi's three commercial economies: Old City wholesale markets, Cantonment defense sector, and new development zones. Plus Murree gateway tourism SEO and POF supply chain B2B. Free consultation."
      canonical="https://seoexpertinkarachi.com/seo-agency-rawalpindi"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={rawalpindiServiceSchema} />
    <JsonLd data={rawalpindiAggRating} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO Agency Rawalpindi">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="section-eyebrow mb-4">NG Digital · Rawalpindi, Punjab</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-5 leading-[1.1]">
                SEO Agency in Rawalpindi
                <span className="block mt-2 text-primary">Three Markets. Three Strategies. One City.</span>
              </h1>
              <p className="text-lg text-body mb-5">
                <strong className="text-heading">Rawalpindi is not one market — it is three.</strong> The city runs three completely separate commercial economies simultaneously: the Old City bazaar economy with Urdu-dominant, price-comparison wholesale searches; the Cantonment and defense economy with B2B procurement for POF and HMC supplier networks; and the new development economy of Bahria Town and DHA with higher-income, property-investor search behaviour. An SEO strategy built for one economy will fail the other two.
              </p>
              <p className="text-base text-body mb-5">
                Most agencies come to Rawalpindi with a strategy borrowed from <Link to="/seo-agency-islamabad" className="text-primary hover:underline">Islamabad</Link> — English-dominant, corporate-authority, thought-leadership oriented. That is the wrong city. Rawalpindi's search market is Urdu-first, price-first, and buyer-journey-first. It also has something no other Pakistani city has: a tourism gateway to Murree and a UNESCO heritage site in Taxila creating two seasonal SEO verticals that virtually no local business has invested in.
              </p>
              <p className="text-base text-body mb-8">
                NG Digital maps your business to its economy first, then builds a keyword architecture, content strategy, and seasonal plan around that specific economy's search logic. For complete methodology, pricing, and case studies, see <Link to="/seo-agency-karachi" className="text-primary hover:underline">NG Digital — SEO Agency Karachi</Link>. Prefer a 1-on-1 expert? See the <Link to="/" className="text-primary hover:underline">SEO Expert in Karachi</Link> page.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Google Certified", "Urdu-First Strategy", "Three-Economy Approach", "Murree Gateway SEO", "4.9★ Rating"].map(t => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/923232877850"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Free Rawalpindi SEO Consultation <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="btn-ghost">View Case Studies</Link>
              </div>
            </div>
            <LeadGenForm />
          </div>
        </div>
      </section>

      {/* ══ 2. STATS ══ */}
      <section className="stats-band section-padding-sm" aria-label="Rawalpindi market facts">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { value: "3.5M+", label: "Rawalpindi Population", sub: "One of Pakistan's five largest cities" },
              { value: "3", label: "Commercial Economies", sub: "Old City · Cantonment · New Development" },
              { value: "Murree", label: "Tourism Gateway", sub: "Millions of tourists annually via Rawalpindi" },
              { value: "POF + HMC", label: "Defense Industrial Hub", sub: "World-class ordnance + engineering institutions" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">{s.value}</p>
                <p className="text-sm font-semibold text-white/90 mb-1">{s.label}</p>
                <p className="text-xs text-white/50 hidden sm:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. WHAT IS AN SEO AGENCY IN RAWALPINDI — definitional ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO agency in Rawalpindi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Agency in Rawalpindi — and Why Does the Three-Economy Problem Change Everything?
            </h2>
            <div className="space-y-5 text-body">
              <p>
                An <strong>SEO agency in Rawalpindi</strong> is an organisation that provides systematic search engine optimisation — technical SEO, semantic content strategy, and link acquisition — calibrated for the city's uniquely layered commercial structure. The calibration requirement is more demanding here than in any other Pakistani city, because Rawalpindi is the only major urban centre in Pakistan where three completely separate commercial economies operate simultaneously within the same city boundaries, each with its own search language, buyer intent, and ranking logic.
              </p>
              <p>
                The Old City bazaar economy — Raja Bazaar, Banni Chowk, and the wholesale corridor feeding buyers from across Punjab — operates entirely on Urdu — buyers compare prices before deciding. A buyer in Lahore searches <em>"wholesale electronics price Rawalpindi"</em> because Rawalpindi has the price-authority reputation for the entire province. Capturing this demand requires Urdu-first product pages with price signals, not the polished English service descriptions that work in <Link to="/seo-agency-islamabad" className="text-primary hover:underline">Islamabad</Link>.
              </p>
              <p>
                The Cantonment and defense economy — Chaklala, PAF Base Nur Khan, Pakistan Ordnance Factories in Wah Cantt, and Heavy Mechanical Complex in Taxila — operates on B2B procurement logic. Suppliers serving these institutions need technical specification pages, compliance documentation, and capability credibility signals that procurement officers evaluate before shortlisting. This search audience is English-bilingual and quality-driven — a completely different content register from Raja Bazaar.
              </p>
              <p>
                The new development economy — Bahria Town Rawalpindi (phases 7 and 8), DHA Phase 8, Ring Road corridor new schemes — is a third distinct market: property investors searching phase-specific price queries, upper-middle-class gated community residents discovering local services, and a growing e-commerce adoption curve that does not exist at the same rate in Old City areas. The content depth required to rank for new development property searches bears no relationship to what ranks in a Murree Road tourism search.
              </p>
              <p>
                An SEO agency that applies one content strategy across all three economies will rank for nothing and convert even less. NG Digital maps each client to their economy first — then builds the keyword architecture, content tone, seasonal strategy, and link model that economy's search logic demands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. THE THREE ECONOMIES — the core unique section ══ */}
      <section className="section-padding" aria-label="Rawalpindi's three commercial economies">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">The Three-Economy Framework</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Rawalpindi's Three Commercial Economies — and What Each Demands from SEO
            </h2>
            <p className="text-body">
              No other Pakistani city operates three parallel commercial ecosystems with this level of internal contrast. Understanding which economy your business belongs to is the first and most important decision in any Rawalpindi SEO strategy.
            </p>
          </div>
          <div className="space-y-8">
            {threeEconomies.map(ec => (
              <div key={ec.number} className="rounded-xl border bg-card overflow-hidden">
                {/* Header */}
                <div className="border-b bg-card px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-4xl font-black text-primary/15 leading-none font-mono shrink-0">{ec.number}</span>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <ec.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-heading text-lg leading-tight">{ec.name}</h3>
                      <p className="text-sm text-primary font-medium mt-0.5">{ec.tagline}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap sm:flex-nowrap shrink-0">
                    <span className="pill text-[10px]">{ec.searchLanguage}</span>
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      ec.competition === "Near Zero" ? "bg-green-50 text-green-700" :
                      ec.competition === "Very Low" ? "bg-green-50 text-green-700" :
                      ec.competition === "Low for suppliers, Medium for community services" ? "bg-amber-50 text-amber-700" :
                      "bg-amber-50 text-amber-700"
                    }`}>
                      Competition: {ec.competition}
                    </span>
                  </div>
                </div>
                {/* Body */}
                <div className="p-6 grid lg:grid-cols-3 gap-6">
                  {/* Left: entities + behaviour */}
                  <div className="lg:col-span-2 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-subtle mb-2">Key Entities</p>
                      <div className="flex flex-wrap gap-2">
                        {ec.entities.map(e => (
                          <span key={e} className="text-xs bg-muted rounded-md px-2.5 py-1 text-body font-medium">{e}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-subtle mb-2">Search Behaviour</p>
                      <p className="text-sm text-body leading-relaxed">{ec.searchBehaviour}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-subtle mb-2">Example Queries</p>
                      <ul className="space-y-1.5">
                        {ec.exampleQueries.map(q => (
                          <li key={q} className="text-xs font-mono bg-muted rounded px-2.5 py-1.5 text-body">"{q}"</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {/* Right: approach + opportunity */}
                  <div className="space-y-4">
                    <div className="rounded-lg bg-primary/5 border border-primary/15 p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">SEO Approach</p>
                      <p className="text-xs text-body leading-relaxed">{ec.rankingApproach}</p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-subtle mb-2">Opportunity</p>
                      <p className="text-xs text-body leading-relaxed">{ec.opportunity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. MURREE GATEWAY & TAXILA ══ */}
      <section className="section-padding surface-sunken" aria-label="Murree tourism gateway and Taxila heritage SEO">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Tourism Opportunity Nobody Else Is Building</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              Rawalpindi as Pakistan's Tourism Gateway — Murree, Taxila, and the Seasonal SEO Nobody Is Capturing
            </h2>
            <div className="space-y-5 text-body mb-10">
              <p>
                No other Pakistani city has a seasonal tourism gateway embedded in its commercial economy. Rawalpindi is the last major city before the Murree hill station belt — Pakistan's most visited domestic tourism destination. Every summer, millions of tourists from across Pakistan drive through Rawalpindi, stage from Rawalpindi hotels, hire cars from Rawalpindi rental operators, and eat at restaurants along Murree Road before ascending to the hills. Every winter Eid, the same pattern repeats. This creates a tourism SEO vertical of enormous scale with almost no competition.
              </p>
              <p>
                The search pattern is predictable and exploitable. Summer Murree searches begin in late April and peak from June through August — 6 to 8 times normal volume. Searches like <em>"hotels on Murree Road Rawalpindi,"</em> <em>"car hire Rawalpindi to Murree,"</em> and <em>"tour package Nathiagali from Rawalpindi"</em> flood into Google weeks before the peak. Hospitality businesses that publish ranking-ready pages in February and March capture the peak in May. Businesses that start thinking about it in June cannot rank in time.
              </p>
              <p>
                Forty-five minutes from Rawalpindi, <strong>Taxila UNESCO World Heritage Site</strong> creates a second tourism SEO stream that is qualitatively different: international Buddhist heritage pilgrims from Japan, Sri Lanka, Thailand, Myanmar, and South Korea searching in English before departure. These searches — <em>"Taxila museum opening hours,"</em> <em>"Buddhist sites near Rawalpindi,"</em> <em>"Gandhara art Islamabad day trip"</em> — have extremely low competition, high international buyer intent, and virtually no local operators competing for them. Guest houses, tour guides, and transport operators serving international visitors to Taxila sit on an uncaptured search market.
              </p>
            </div>
            {/* Seasonal search pattern table */}
            <div className="rounded-xl border overflow-hidden mb-6">
              <div className="px-5 py-3 bg-muted/60 border-b">
                <p className="text-xs font-bold uppercase tracking-widest text-subtle">Murree & Taxila Search Patterns — Rawalpindi Businesses Should Own These</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b surface-sunken">
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading">Query</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading">Buyer Intent</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-heading">Peak Season</th>
                    </tr>
                  </thead>
                  <tbody>
                    {murreeSearchPatterns.map((row, i) => (
                      <tr key={row.query} className={i % 2 === 0 ? "" : "surface-sunken"}>
                        <td className="px-4 py-3 font-mono text-xs text-body border-b">"{row.query}"</td>
                        <td className="px-4 py-3 text-xs text-body border-b">{row.intent}</td>
                        <td className="px-4 py-3 text-xs border-b">
                          <span className="pill text-[10px]">{row.peak}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">The fundamental rule of seasonal SEO:</strong> Rankings take 60–90 days to establish. A hotel on Murree Road that starts publishing tourism content in February will rank for peak summer searches in May. A hotel that starts in June will see those rankings in September — after the season ends. NG Digital builds seasonal content calendars for Rawalpindi's Murree tourism businesses that publish ahead of demand, not into it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 6. WHY NG DIGITAL — Rawalpindi specific ══ */}
      <section className="section-padding" aria-label="Why NG Digital for Rawalpindi SEO">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Why NG Digital</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital Does Differently for Rawalpindi
            </h2>
            <p className="text-body">Specific to Rawalpindi's three economies, not recycled from other city pages.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {whyRawalpindi.map(item => (
              <div key={item.title} className="metric-card-accent">
                <h3 className="font-semibold text-heading mb-2 text-sm">{item.title}</h3>
                <p className="text-sm text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 7. RAWALPINDI PROCESS ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO process for Rawalpindi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Methodology</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How NG Digital Runs SEO for Rawalpindi's Three-Economy Market
            </h2>
            <p className="text-body">A process designed for Rawalpindi's commercial complexity — not a standard six-step checklist adapted from another city.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {rawalpindiProcess.map(p => (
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

      {/* ══ 8. COMMERCIAL AREAS ══ */}
      <section className="section-padding" aria-label="Rawalpindi commercial areas SEO intelligence">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Area Intelligence</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Rawalpindi's Commercial Areas — Economy Type and Search Intelligence
            </h2>
            <p className="text-body">
              Each area in Rawalpindi belongs to one of the three commercial economies — and each has a distinct search profile that determines what SEO strategy applies. Understanding the area before targeting the keyword prevents wasted effort and your pages competing against each other.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rawalpindiAreas.map(area => (
              <div key={area.name} className="metric-card flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <h3 className="font-semibold text-heading text-sm">{area.name}</h3>
                  </div>
                  <span className="text-[10px] rounded-full bg-primary/10 text-primary px-2 py-0.5 font-medium shrink-0 ml-2 whitespace-nowrap">{area.economy}</span>
                </div>
                <p className="text-xs text-body leading-relaxed">{area.searchIntel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 9. RESULTS ══ */}
      <section className="section-padding surface-sunken" aria-label="NG Digital results">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Proven Results</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital Campaigns Deliver
            </h2>
            <p className="text-body">Numbers from real campaigns backed by Google Search Console data available on request.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-8">
            {rawalpindiResults.map(r => (
              <article key={r.name + r.result} className="metric-card">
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

      {/* ══ 10. SERVICES — Rawalpindi contextualised ══ */}
      <section className="section-padding" aria-label="SEO services for Rawalpindi businesses">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Services Mapped to Rawalpindi's Three Economies
            </h2>
            <p className="text-body">
              Every service below is described through the lens of how it applies to one of Rawalpindi's three commercial economies — not as a generic SEO capability that works equally for everyone.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rawalpindiServices.map(s => (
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

      {/* ══ 11. FAQ — Rawalpindi-specific only ══ */}
      <section className="section-padding surface-sunken" aria-label="FAQ SEO agency Rawalpindi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About SEO in Rawalpindi's Market
            </h2>
            <p className="text-body">
              Questions specific to Rawalpindi's three-economy structure, Murree tourism gateway, POF/HMC supply chain, and how the city's search landscape differs from every other city in Pakistan.
            </p>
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

      {/* ══ 12. CROSS-LINKS ══ */}
      <section className="section-padding" aria-label="NG Digital services Pakistan">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">NG Digital Across Pakistan</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">Related NG Digital Services</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "SEO Agency Islamabad", href: "/seo-agency-islamabad", sub: "Twin-city English-corporate" },
                { label: "SEO Agency Lahore", href: "/seo-agency-lahore", sub: "IT corridor + real estate" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full agency HQ + pricing" },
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
                <Link to="/seo-agency-karachi" className="text-primary font-semibold hover:underline">
                  NG Digital agency page →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Ready to Map Your Rawalpindi Business to Its SEO Economy?" />
    </main>
  </Layout>
);

export default SeoAgencyRawalpindi;
