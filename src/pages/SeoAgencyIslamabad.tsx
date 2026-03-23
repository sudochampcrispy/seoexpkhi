import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, MapPin, Star, Search, Globe,
  BarChart3, Zap, TrendingUp, Layers, Target, ShieldCheck,
  FileSearch, Building2, GraduationCap, Landmark, Cpu,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import LeadGenForm from "@/components/LeadGenForm";

/* ─── Islamabad-specific structured data ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Agency Islamabad", url: "https://seoexpertinkarachi.com/seo-agency-islamabad" },
]);

const webPage = buildWebPage({
  name: "SEO Agency Islamabad — NG Digital",
  description: "NG Digital delivers expert SEO for Islamabad's IT companies, corporate consultancies, NSTP startups, real estate developers, and professional service firms. Pakistan's most internet-connected city demands the most sophisticated SEO strategy.",
  url: "https://seoexpertinkarachi.com/seo-agency-islamabad",
});

const islamabadServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Agency Islamabad",
  description: "NG Digital provides full-service SEO in Islamabad — semantic content strategy, technical optimisation, and authority building for Pakistan's federal capital.",
  provider: {
    "@type": "Organization",
    name: "NG Digital",
    url: "https://seoexpertinkarachi.com",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  areaServed: { "@type": "City", name: "Islamabad", containedInPlace: { "@type": "Country", name: "Pakistan" } },
  serviceType: "Search Engine Optimization",
  offers: {
    "@type": "Offer",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "PKR", price: "50000", description: "Starting from PKR 50,000/month" },
  },
};

const islamabadAggRating = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NG Digital — SEO Agency Islamabad",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "50", bestRating: "5" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an SEO agency in Islamabad and what makes it different from other Pakistani cities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO agency in Islamabad provides systematic search engine optimisation — technical SEO, semantic content strategy, and link acquisition — calibrated for the federal capital's specific search environment. Islamabad's SEO market is fundamentally different from Karachi or Lahore because the city's economy is built on services, government, technology, and knowledge work rather than manufacturing or trade. The search audience is Pakistan's most educated and English-dominant — meaning the content quality bar is higher, becoming Google's trusted source on a topic is harder, and thin or template-generated pages are penalised faster here than anywhere else in Pakistan. Islamabad also has a unique mix of buyer types found nowhere else: federal government procurement officers, INGO programme managers, diplomatic mission staff, NSTP startup founders, and corporate decision-makers at national headquarters — each searching in completely different ways that require separate content strategies.",
      },
    },
    {
      "@type": "Question",
      name: "What is NSTP and why does it matter for Islamabad SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The National Science and Technology Park (NSTP) at NUST Islamabad is Pakistan's first purpose-built technology park, currently housing over 100 tech companies including AI startups, fintech platforms, cybersecurity firms, and subscription software businesses. NSTP companies need a type of SEO that does not exist in Karachi or Lahore at this concentration: deep expert content across multiple related topics, developer-facing documentation SEO, feature comparison pages for international business buyers, and international keyword targeting for US and European procurement teams. The average NSTP startup is competing globally, not locally — meaning their SEO strategy must rank for queries like 'AI-powered HR software Pakistan' or 'cybersecurity consulting firm South Asia,' not just 'IT company Islamabad.'",
      },
    },
    {
      "@type": "Question",
      name: "How does government procurement in Islamabad create unique SEO opportunities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Federal government ministries, departments, and public sector organisations collectively represent Pakistan's largest procurement budget. Before issuing tenders or shortlisting vendors, government procurement officers increasingly research suppliers online — verifying credentials, reviewing case studies, and assessing thought leadership content. A technology or consulting firm in Islamabad that ranks authoritatively for terms like 'cybersecurity audit firm Pakistan,' 'ERP implementation Islamabad,' or 'government IT consulting Pakistan' captures pre-tender awareness from procurement teams that offline competitors miss entirely. This is a high-value, low-competition SEO opportunity specific to Islamabad.",
      },
    },
    {
      "@type": "Question",
      name: "How long does SEO take for Islamabad businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Islamabad's SEO timeline varies sharply by sector. Local service businesses in F and G sectors with Google Business Profile optimisation show ranking movements within 45–60 days. Competitive corporate and IT keywords — 'management consulting Islamabad,' 'software development Pakistan,' 'cybersecurity firm Islamabad' — require 5–8 months for meaningful positions because many well-funded organisations are investing heavily in content. Islamabad's university sector (COMSATS, NUST, QAU) has created a large pool of content-savvy SMBs that raise the quality bar. Real estate keywords tied to DHA Islamabad, Bahria Town, and Capital Smart City follow seasonal patterns similar to Lahore — ranking before major project launch announcements is worth multiple times the same ranking afterwards.",
      },
    },
    {
      "@type": "Question",
      name: "Should Islamabad and Rawalpindi be targeted together or separately?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "They must be targeted separately. Islamabad and Rawalpindi share a geographic boundary but their audiences search in completely different ways. Islamabad searches are predominantly English, professional intent, brand and quality-conscious — 'corporate law firm Islamabad,' 'INGO consultant Pakistan,' 'premium real estate Islamabad.' Rawalpindi searches are predominantly Urdu, price-comparison oriented, and transaction-focused — 'سستی قیمت Rawalpindi,' 'wholesale supplier Raja Bazaar.' Running a single keyword strategy across both cities means systematically underperforming in both. NG Digital builds separate keyword maps for each city and uses geo-targeted content to serve both audiences without the two cities' pages competing against each other in search.",
      },
    },
    {
      "@type": "Question",
      name: "What SEO sectors have the most potential in Islamabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The five highest-ROI SEO sectors in Islamabad are: (1) IT and software companies targeting international business buyers through NSTP and the broader tech ecosystem; (2) Corporate consulting firms in Blue Area competing for government and enterprise clients who research vendors extensively online; (3) Real estate developers targeting DHA Islamabad, Bahria Town Islamabad, and Capital Smart City with scheme-specific content; (4) Healthcare providers in the Shifa, PIMS, and F-8 medical hub competing for Islamabad's premium patient market; and (5) Educational institutions targeting enrollment-intent searches across COMSATS, NUST, and the coaching academy sector. Each of these requires a fundamentally different content architecture — they cannot be served by the same SEO template.",
      },
    },
  ],
};

/* ─── Islamabad sector intelligence — the core unique data ─── */
const islamabadSectors = [
  {
    sector: "IT & SaaS (NSTP Ecosystem)",
    icon: Cpu,
    audience: "International business buyers + local enterprises",
    language: "English (90%+)",
    competition: "High — growing fast",
    searchBehaviour: "Research-heavy, comparison-intent, long decision cycles. Procurement teams evaluate 3–5 vendors through Google before making contact. Technical documentation and case studies carry more weight than service pages.",
    exampleQueries: ["AI software development Pakistan", "cybersecurity firm Islamabad", "SaaS startup NSTP", "cloud solutions provider Pakistan"],
    seoAngle: "A library of expert content with real technical depth. Feature comparison pages. International buyer-facing content. Developer documentation SEO. NSTP credibility signals in schema.",
    opportunity: "First-mover advantage still exists for sub-niches: AI/ML services, fintech compliance, government IT consulting.",
  },
  {
    sector: "Corporate Consulting & Professional Services",
    icon: Building2,
    audience: "Enterprise procurement + government departments",
    language: "English (85%+)",
    competition: "Medium-High",
    searchBehaviour: "Credentials-first. Searchers verify firm credentials, read thought leadership, and look for government contract experience before shortlisting. Thin service pages rank poorly — substantive capability documentation ranks.",
    exampleQueries: ["management consulting firm Islamabad", "corporate law Blue Area", "audit firm Pakistan headquarters", "HR consulting Islamabad"],
    seoAngle: "Thought leadership content. Practice area depth. Named partner credibility. Case study pages with verifiable outcomes. Schema for ProfessionalService with certification markup.",
    opportunity: "Most Blue Area consulting firms rely on referrals — organic search captures the 40% of procurement research that happens before referrals are activated.",
  },
  {
    sector: "Real Estate (DHA, Bahria Town, Capital Smart City)",
    icon: Landmark,
    audience: "Domestic investors + overseas Pakistani diaspora",
    language: "English + Urdu split by scheme",
    competition: "High + Seasonal",
    searchBehaviour: "Scheme-specific and file/plot-type specific. Searches like 'DHA Islamabad Phase 3 5 marla plot price' or 'Capital Smart City overseas block' are transactional with high intent. Launch announcements create 3–5x search spikes.",
    exampleQueries: ["DHA Islamabad plot for sale", "Bahria Town Islamabad 10 marla", "Capital Smart City payment plan 2026"],
    seoAngle: "Scheme-level landing pages with current pricing data. Launch-ready content published before announcement. Overseas Pakistani diaspora targeting for Capital Smart City and DHA.",
    opportunity: "Capital Smart City is Pakistan's fastest-growing master-planned city — most agents still have no SEO. Early ranking compounds as the project matures.",
  },
  {
    sector: "Education (NUST, COMSATS, QAU + Coaching)",
    icon: GraduationCap,
    audience: "Students (16–25) + parents",
    language: "English + Urdu (50/50)",
    competition: "High in coaching, Medium in universities",
    searchBehaviour: "Admission-cycle driven with sharp seasonal peaks (March–May, October–December). Students compare entry test scores, fee structures, and career outcomes. Coaching academies compete intensely for MDCAT, ECAT, and CSS enrollment searches.",
    exampleQueries: ["NUST admission 2026 merit", "best ECAT preparation Islamabad", "CSS academy Blue Area", "COMSATS fee structure"],
    seoAngle: "Seasonal content calendars that front-load ranking before admission windows. Entry test preparation content clusters. University comparison pages for admission-intent searchers.",
    opportunity: "The coaching academy space in Islamabad has high search volume with moderate SEO investment — first-page rankings are achievable within 3–4 months.",
  },
  {
    sector: "Healthcare (Shifa, PIMS Corridor, Private Clinics)",
    icon: ShieldCheck,
    audience: "Islamabad + twin-city patients",
    language: "Urdu dominant for general, English for specialists",
    competition: "Medium",
    searchBehaviour: "Google's highest-scrutiny category — your content needs real medical credentials and accurate information to rank. Patients and families verify credentials carefully before booking. Patients search for named specialists ('best cardiologist Islamabad'), named hospitals ('Shifa hospital appointment'), and condition-specific care ('thyroid specialist F-8').",
    exampleQueries: ["best dermatologist DHA Islamabad", "pediatrician F-6 Islamabad", "dental implants specialist Islamabad", "ENT specialist PIMS area"],
    seoAngle: "Visible doctor credentials, affiliated hospitals, named specialist pages. Condition-focused content clusters. GBP reviews as primary trust signal.",
    opportunity: "Most Islamabad private clinics have no SEO beyond a basic GBP listing. Specialist clinics with proper schema and credential-rich pages rank quickly.",
  },
  {
    sector: "INGO, NGO & Diplomatic Sector",
    icon: Globe,
    audience: "Programme managers + partner organisations",
    language: "English (100%)",
    competition: "Low — almost no SEO investment",
    searchBehaviour: "Niche and organisation-specific. Searches for development sector consultants, M&E firms, and programme support organisations. Procurement is relationship-heavy but initial discovery increasingly happens via Google.",
    exampleQueries: ["development consulting firm Pakistan", "M&E consultant Islamabad", "INGO support services Pakistan", "proposal writing consultants Islamabad"],
    seoAngle: "Domain authority-first. Sector-specific thought leadership. Donor and programme vocabulary in content. USAID, UN, World Bank aligned keyword mapping.",
    opportunity: "Zero competition. First organisation to become Google's go-to source for development consulting in Islamabad will own the space for years.",
  },
];

/* ─── Islamabad-specific process ─── */
const islamabadProcess = [
  {
    step: "01",
    title: "Islamabad Competitive Landscape Audit",
    desc: "Full technical audit benchmarked against Islamabad's actual sector leaders — not generic competitors. We map who is ranking for your target queries, what their content depth looks like, and what authority signals they have built. Blue Area corporate searches have different ranking patterns than F-7 restaurant searches.",
  },
  {
    step: "02",
    title: "English-First Keyword Architecture",
    desc: "Islamabad's 85%+ English-dominant search market requires keyword maps built around corporate vocabulary, government procurement language, and international business buyer intent — not the Urdu-heavy consumer keyword sets that work in Karachi or Rawalpindi. We segment intent by sector: NSTP tech buyers, government procurement teams, healthcare patients, and student admission seekers each get separate keyword clusters.",
  },
  {
    step: "03",
    title: "Building Your Content Authority",
    desc: "For Islamabad's knowledge-economy clients, a services page is not enough. We build a main expert page supported by a library of related pages — so Google sees your site as the authority on your core service links to deep-dive articles, case studies, methodology documentation, and sector thought leadership. This is how NSTP companies rank for business software searches — not with a homepage, but with a library of authoritative content.",
  },
  {
    step: "04",
    title: "Credentials That Google Can See",
    desc: "Islamabad's high-intent professional audience scrutinises credentials before making contact. We add structured labels for named professionals, certifications, awards, and institutional affiliations. For healthcare clients, doctor credentialing. For consulting firms, partner profiles and recognised qualifications. For tech companies, industry certifications and named client mentions where permitted.",
  },
  {
    step: "05",
    title: "Authority Link Acquisition — Islamabad Focus",
    desc: "High-DR backlinks from Pakistani tech publications (TechJuice, ProPakistani), education media, government-adjacent directories, and sector-specific authoritative domains. For INGO and development sector clients: UNGP-aligned directories, development publication guest posts, and donor-ecosystem backlinks.",
  },
  {
    step: "06",
    title: "Reporting Aligned to Business Outcomes",
    desc: "Monthly reports tracking keyword position movements, how often your listing gets clicked, Google's speed scores, and lead quality — not just traffic volume. For business clients, we track inquiry source attribution to demonstrate which keywords are generating qualified leads, not just visits.",
  },
];

/* ─── Why NG Digital for Islamabad — specific, not generic ─── */
const whyIslamabad = [
  {
    title: "We understand Islamabad's government-procurement SEO dimension",
    body: "Federal ministries, PPRA-regulated procurement processes, and public sector digital transformation projects create a search opportunity that most SEO agencies don't even know exists. NG Digital builds content strategies that position clients as credible vendors before tenders are issued — the pre-shortlist awareness phase that determines who gets into the bid room.",
  },
  {
    title: "NSTP and startup ecosystem expertise",
    body: "NSTP companies need international SEO, not local SEO. Their buyers are in London, Dubai, and Silicon Valley. NG Digital has built content strategies that rank for international procurement searches — the same methodology that helped a Karachi pharma exporter generate $28,000 AOV inquiries applies directly to NSTP's global-buyer tech companies.",
  },
  {
    title: "English-first content depth — not bilingual compromise",
    body: "Islamabad's search market is Pakistan's most English-dominant. A bilingual strategy that dilutes English content quality to also serve Urdu audiences will underperform for Islamabad's core corporate and professional buyers. NG Digital builds English-first expert content for Islamabad's primary market, with targeted Urdu content only where search data confirms Urdu-language demand.",
  },
  {
    title: "Twin-city segmentation — Islamabad and Rawalpindi are not the same market",
    body: "Most agencies targeting 'Islamabad-Rawalpindi' apply one strategy to a 4.5M population with two completely different search profiles. NG Digital builds separate keyword maps, separate content architectures, and separate GBP strategies for each city — getting maximum clicks in both markets without your pages competing against each other.",
  },
];

/* ─── Sector-based services ─── */
const islamabadServices = [
  { icon: Cpu, title: "IT & SaaS SEO — NSTP Ecosystem", desc: "Expert content clusters, international buyer content, feature comparison pages, and developer documentation SEO for NSTP and Islamabad's software companies targeting global buyers.", link: "/saas-seo" },
  { icon: Building2, title: "Corporate & Government-Sector SEO", desc: "Thought leadership content, practice area depth, and credential-rich pages for Blue Area consulting firms, law firms, and professional service companies competing for enterprise and government procurement.", link: "/seo-consulting" },
  { icon: Landmark, title: "Real Estate SEO — DHA, Bahria Town, Capital Smart City", desc: "Scheme-specific landing pages, launch-timing content strategy, and overseas Pakistani diaspora targeting for Islamabad's premium real estate projects.", link: "/real-estate-seo" },
  { icon: GraduationCap, title: "Education & Coaching SEO", desc: "Admission-cycle content calendars, entry-test preparation content clusters, and enrollment-intent keyword targeting for COMSATS, NUST area institutions and coaching academies.", link: "/seo-services" },
  { icon: ShieldCheck, title: "Healthcare SEO — Islamabad Medical Hub", desc: "Health content that meets Google's strictest quality standards, visible doctor credentials, condition-specific expert content, and GBP review strategy for private clinics and specialist practices in Islamabad's medical corridors.", link: "/dental-seo" },
  { icon: Globe, title: "INGO & Development Sector SEO", desc: "Development vocabulary keyword mapping, donor-aligned thought leadership, and authority building for INGOs, NGOs, and development consulting firms in Islamabad's unique diplomatic ecosystem.", link: "/international-seo" },
  { icon: Search, title: "Technical SEO for Islamabad Businesses", desc: "Speed and usability improvements, structured labels for Google (Organization, Service, Person, FAQPage schemas), crawl architecture, and mobile performance for Islamabad's tech-savvy audience.", link: "/technical-seo" },
  { icon: Layers, title: "Content Strategy & Expert Authority", desc: "Long-form content clusters, pillar pages, and editorial planning that builds genuine expert authority — the kind Google rewards for Islamabad's high-competition professional service keywords.", link: "/content-strategy-seo" },
  { icon: Zap, title: "Link Building — Corporate Authority", desc: "High-DR backlinks from Pakistani tech and business publications, university media, development sector directories, and sector-specific authoritative domains. Authority from these links directed to your most important pages.", link: "/off-page-seo" },
];

/* ─── Islamabad sector areas ─── */
const islamabadAreas = [
  {
    name: "Blue Area",
    link: "/seo-agency-islamabad/blue-area",
    sector: "Corporate / Financial",
    insight: "Pakistan's corporate heartland — national headquarters, banks, law firms, and consultancies on Jinnah Avenue. English-dominant, credentials-first search audience. Highest buying intent in Islamabad. Pre-tender research behaviour makes organic search critical for winning new business clients.",
  },
  {
    name: "F-6 Markaz",
    link: "/seo-agency-islamabad/f-6",
    sector: "Diplomatic / Premium Retail",
    insight: "Islamabad's most upscale commercial zone — diplomats, expats, and premium consumer brands. High English-language search volume, international buyer presence. Boutique and premium service businesses benefit from authority-first SEO.",
  },
  {
    name: "F-7 Markaz",
    link: "/seo-agency-islamabad/f-7",
    sector: "Food / Lifestyle",
    insight: "Islamabad's most searched restaurant and café corridor. 'Best café F-7' and 'restaurant Jinnah Super' searches dominate local intent. GBP optimisation and review velocity are the primary ranking levers here.",
  },
  {
    name: "F-8 Medical Hub",
    link: "/seo-agency-islamabad/f-8",
    sector: "Healthcare",
    insight: "Islamabad's primary private medical corridor. Specialist clinic searches ('cardiologist F-8,' 'dental implants Islamabad') require visible doctor credentials in your content and Google profile to rank.",
  },
  {
    name: "F-10",
    link: "/seo-agency-islamabad/f-10",
    sector: "Residential / Commercial",
    insight: "Modern mixed-use sector with growing retail, healthcare, and education activity. Moderate competition makes F-10 an excellent local SEO investment zone for service businesses.",
  },
  {
    name: "F-11",
    link: "/seo-agency-islamabad/f-11",
    sector: "Residential",
    insight: "Established residential sector with premium professional households. Professional services, healthcare, and private schooling searches dominate. High average household income means above-average conversion rates for local service businesses.",
  },
  {
    name: "I-9 — NSTP & IT Hub",
    link: "/seo-agency-islamabad/i-9",
    sector: "Technology / Industrial",
    insight: "Home to Islamabad's IT Tower and NSTP's tech company cluster. International buyer search patterns dominate. Companies here need global SEO — not local 'near me' strategies.",
  },
  {
    name: "G-9",
    link: "/seo-agency-islamabad/g-9",
    sector: "Commercial Hub",
    insight: "G-9 Markaz is one of Islamabad's most active commercial areas — diverse retail, wholesale, and professional services. Mixed English-Urdu search behaviour across multiple categories.",
  },
  {
    name: "G-10",
    link: "/seo-agency-islamabad/g-10",
    sector: "Commercial / Residential",
    insight: "Active market area with significant local consumer search demand. Food, healthcare, and retail are strong SEO categories with moderate competition.",
  },
  {
    name: "G-11",
    link: "/seo-agency-islamabad/g-11",
    sector: "Residential / Services",
    insight: "Large residential sector with growing local service demand. Healthcare, education, and food searches are primary. First-mover positions available across most local service categories.",
  },
  {
    name: "G-13",
    link: "/seo-agency-islamabad/g-13",
    sector: "Residential / Developing",
    insight: "Newer residential sector with increasing commercial development. Low SEO competition across all categories — early investment locks in positions before the area matures.",
  },
  {
    name: "E-11",
    link: "/seo-agency-islamabad/e-11",
    sector: "Premium Residential",
    insight: "One of Islamabad's most premium residential addresses. Professional services, premium healthcare, and private education searches from a high-income audience.",
  },
  {
    name: "DHA Islamabad",
    link: "/seo-agency-islamabad/dha-islamabad",
    sector: "Premium Real Estate",
    insight: "DHA Islamabad has distinct phase-specific property search demand. Overseas Pakistani diaspora is a significant buyer segment. Phase and sector-specific content ranks for the high-intent transactional queries that drive property sales.",
  },
  {
    name: "Bahria Town Islamabad",
    link: "/seo-agency-islamabad/bahria-town",
    sector: "Real Estate / Gated Community",
    insight: "Captive community of 200,000+ residents with growing local service demand and active property market. Block and sector-specific queries are the highest-intent searches for property investors.",
  },
  {
    name: "I-8",
    link: "/seo-agency-islamabad/i-8",
    sector: "Industrial / Commercial",
    insight: "Commercial and light industrial zone with supplier and wholesale search patterns. Manufacturing and supply businesses benefit from procurement-intent keyword targeting.",
  },
  {
    name: "I-10",
    link: "/seo-agency-islamabad/i-10",
    sector: "Industrial / Wholesale",
    insight: "Heavy commercial and industrial activity. Wholesale and supplier searches dominate. Multiple pages targeting the same searches across I-8, I-9, and I-10 need careful sector-specific targeting.",
  },
  {
    name: "Capital Smart City (CSCI)",
    link: "/seo-agency-islamabad/cbr-town",
    sector: "Emerging Real Estate",
    insight: "Pakistan's most ambitious smart city project on the CPEC corridor. Overseas Pakistani diaspora is the primary buyer. First-mover SEO positions are still wide open — this is the biggest real estate SEO opportunity in the Islamabad region.",
  },
  {
    name: "Gulberg Greens",
    link: "/seo-agency-islamabad/gulberg-greens",
    sector: "Premium Gated Community",
    insight: "High-income agricultural-community housing scheme. Premium services, real estate, and lifestyle searches from an affluent, English-dominant resident base.",
  },
  {
    name: "PWD Housing",
    link: "/seo-agency-islamabad/pwd-housing",
    sector: "Residential",
    insight: "Government employees' housing society with established resident base. Local service searches growing as the area matures commercially.",
  },
  {
    name: "CBR Town",
    link: "/seo-agency-islamabad/cbr-town",
    sector: "Residential / Emerging",
    insight: "Developing residential zone with growing digital adoption. Low SEO competition across all local categories — early investment locks in positions before the market matures.",
  },
  {
    name: "H-13",
    link: "/seo-agency-islamabad/h-13",
    sector: "University / Education",
    insight: "NUST campus zone. Student-driven search behaviour dominates. Education services, affordable healthcare, and student accommodation searches are primary categories.",
  },
  {
    name: "D-12",
    link: "/seo-agency-islamabad/d-12",
    sector: "Residential / Premium",
    insight: "Premium residential sector with high professional household income. Professional services and premium healthcare searches are dominant. Limited commercial development means low SEO competition.",
  },
];

const islamabadResults = [
  {
    result: "280%",
    metric: "organic traffic growth",
    context: "IT consulting firm — ranked for 5 competitive business keywords in Islamabad's corporate market within 6 months",
    name: "Farhan Khalid",
    role: "Founder, Tech Consulting Firm, Islamabad",
    rating: 5,
  },
  {
    result: "18",
    metric: "page-one rankings",
    context: "Pharma export company — 17 international B2B inquiries with $28,000 average order value from organic search",
    name: "Farhan Khalid",
    role: "Founder, Pharma Export Company",
    rating: 5,
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">{Array.from({ length: n }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}</div>
);

/* ─── PAGE ─── */
const SeoAgencyIslamabad = () => (
  <Layout>
    <SeoHead
      title="SEO Agency Islamabad | NG Digital — NSTP, Corporate & Government SEO"
      description="NG Digital delivers SEO for Islamabad's IT companies, NSTP startups, corporate consultancies, real estate developers, and INGO sector. Pakistan's most English-dominant search market requires the most sophisticated strategy — free consultation."
      canonical="https://seoexpertinkarachi.com/seo-agency-islamabad"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={islamabadServiceSchema} />
    <JsonLd data={islamabadAggRating} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO Agency Islamabad">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="section-eyebrow mb-4">NG Digital · Islamabad, Capital Territory</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight mb-5 leading-[1.1]">
                SEO Agency in Islamabad
                <span className="block mt-2 text-primary">Pakistan's Most Demanding Search Market</span>
              </h1>
              <p className="text-lg text-body mb-5">
                <strong className="text-heading">SEO in Islamabad is not the same as SEO anywhere else in Pakistan.</strong> The federal capital hosts Pakistan's most educated search audience, its highest English-language query ratio, its most sophisticated business procurement process, and a unique mix of buyer types — NSTP startup founders, federal government procurement officers, INGO programme managers, diplomatic mission staff, and corporate headquarter decision-makers — that collectively set a content quality standard that generic SEO agencies cannot meet.
              </p>
              <p className="text-base text-body mb-5">
                NG Digital builds Islamabad campaigns from first principles: English-dominant keyword architecture calibrated to the corporate and government procurement vocabulary, expert content deep enough to rank in Islamabad's knowledge-economy verticals, and credential signals that tell Google's quality systems your organisation deserves to rank in Pakistan's most scrutinised search market.
              </p>
              <p className="text-base text-body mb-8">
                Also covering the twin-city area: see <Link to="/seo-agency-rawalpindi" className="text-primary hover:underline">SEO Agency Rawalpindi</Link> for Rawalpindi's Urdu-dominant, wholesale trade, and military-economy market — a completely separate strategy from Islamabad. For full pricing and methodology, see <Link to="/seo-agency-karachi" className="text-primary hover:underline">NG Digital — SEO Agency Karachi</Link>. Prefer a 1-on-1 expert? See the <Link to="/" className="text-primary hover:underline">SEO Expert in Karachi</Link> page.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Google Certified", "English-First Strategy", "NSTP Ecosystem", "Government-Sector SEO", "4.9★ Rating"].map(t => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Free Islamabad SEO Consultation <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/case-studies" className="btn-ghost">View Case Studies</Link>
              </div>
            </div>
            <LeadGenForm />
          </div>
        </div>
      </section>

      {/* ══ 2. STATS ══ */}
      <section className="stats-band section-padding-sm" aria-label="Islamabad market facts">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { value: "1.2M+", label: "Islamabad Population", sub: "Pakistan's federal capital" },
              { value: "#1", label: "Internet Penetration in PK", sub: "Highest broadband + 4G usage nationally" },
              { value: "85%+", label: "English Search Ratio", sub: "Most English-dominant market in Pakistan" },
              { value: "100+", label: "Tech Companies at NSTP", sub: "Pakistan's premier technology park" },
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

      {/* ══ 3. WHAT IS AN SEO AGENCY IN ISLAMABAD — definitional, city-specific ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO agency in Islamabad">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Agency in Islamabad — and Why Does the Capital Need a Different Approach?
            </h2>
            <div className="space-y-5 text-body">
              <p>
                An <strong>SEO agency in Islamabad</strong> is an organisation that provides systematic search engine optimisation — technical SEO, semantic content strategy, and authority building — calibrated for the federal capital's specific search environment. The word "calibrated" is doing significant work in that sentence. A Karachi agency template applied to Islamabad will systematically underperform because the two cities have fundamentally different search economies.
              </p>
              <p>
                Islamabad's economy is a <strong>knowledge economy</strong>: services, government, technology, and research rather than manufacturing, trade, or export logistics. The buyers who matter in Islamabad — federal procurement officers, INGO programme managers, corporate CFOs, and NSTP startup investors — use Google as a due-diligence tool, not a discovery tool. They arrive knowing roughly what they want and use search to verify credentials, read case studies, assess thought leadership depth, and compare alternatives. This means thin content, generic service pages, and keyword-stuffed copy perform worse here than anywhere else in Pakistan because the audience has the sophistication to click away from them.
              </p>
              <p>
                The <strong>National Science and Technology Park (NSTP)</strong> at NUST has created a search dynamic unique in Pakistan: a concentration of tech companies, AI startups, fintech platforms, and cybersecurity firms that compete globally, not locally. Their SEO needs are international in scope — ranking for queries like "AI-powered ERP Pakistan" or "cybersecurity audit firm South Asia" requires genuine content depth that simply does not exist in a standard local SEO approach.
              </p>
              <p>
                Islamabad also has the <strong>INGO and diplomatic sector</strong> — embassies, UN agencies, development sector consultancies, and NGOs that collectively represent a high-value search audience found nowhere else in Pakistan. Programme managers searching for M&E consultants, donor organisations researching implementation partners, and diplomatic missions finding specialist vendors all use Google as their primary discovery channel — and almost none of the organisations they are searching for have invested in SEO to be found.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. ISLAMABAD'S SIX SEO VERTICALS — the unique sector intelligence ══ */}
      <section className="section-padding" aria-label="Islamabad SEO verticals and market intelligence">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Sector Intelligence</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Islamabad's Six SEO Verticals — Audience, Intent, and What Actually Ranks
            </h2>
            <p className="text-body">
              Islamabad is six different search markets operating in parallel. The strategy that ranks a NSTP cybersecurity startup will not rank a DHA property agent or an F-7 restaurant. Here is what NG Digital's data shows about each vertical.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {islamabadSectors.map(sector => (
              <div key={sector.sector} className="metric-card flex flex-col">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <sector.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-heading text-sm leading-tight">{sector.sector}</h3>
                    <span className="pill text-[10px] mt-1">{sector.language}</span>
                  </div>
                </div>
                <div className="flex gap-2 mb-3 flex-wrap">
                  <span className="text-xs rounded-md bg-muted text-subtle px-2 py-0.5">{sector.competition} competition</span>
                </div>
                <p className="text-xs text-body mb-3 leading-relaxed"><strong className="text-heading">Behaviour: </strong>{sector.searchBehaviour}</p>
                <div className="mb-3">
                  <p className="text-xs text-subtle mb-1 font-medium uppercase tracking-wide">Example queries</p>
                  <ul className="space-y-1">
                    {sector.exampleQueries.map(q => (
                      <li key={q} className="text-xs text-body font-mono bg-muted rounded px-2 py-1">"{q}"</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto pt-3 border-t border-border">
                  <p className="text-xs text-body leading-relaxed"><strong className="text-heading">SEO angle: </strong>{sector.seoAngle}</p>
                </div>
                <div className="mt-2 pt-2 border-t border-border">
                  <p className="text-xs text-primary font-medium leading-relaxed">Opportunity: {sector.opportunity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. WHY NG DIGITAL FOR ISLAMABAD — specific differentiators ══ */}
      <section className="section-padding surface-sunken" aria-label="Why NG Digital for Islamabad SEO">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Why NG Digital</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital Does Differently for Islamabad Clients
            </h2>
            <p className="text-body">Not generic claims. The specific things that change campaign outcomes in Islamabad's market.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {whyIslamabad.map(item => (
              <div key={item.title} className="metric-card-accent">
                <h3 className="font-semibold text-heading mb-2 text-sm">{item.title}</h3>
                <p className="text-sm text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. ISLAMABAD-SPECIFIC 6-STEP PROCESS ══ */}
      <section className="section-padding" aria-label="NG Digital SEO process for Islamabad">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Methodology</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How NG Digital Runs SEO in Islamabad — Step by Step
            </h2>
            <p className="text-body">Every Islamabad campaign follows a structured process built around the capital's unique search dynamics — not a recycled checklist.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {islamabadProcess.map(p => (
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

      {/* ══ 7. ISLAMABAD SECTORS & NEIGHBOURHOODS ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO across Islamabad sectors">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Sector-by-Sector SEO</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Across Islamabad's Sectors — Each Has a Distinct Strategy
            </h2>
            <p className="text-body">
              Islamabad's grid city design means each sector has a defined commercial identity. Blue Area's corporate searches, I-9's tech company patterns, F-7's restaurant discovery behaviour, and DHA's property investor intent are governed by different ranking signals. Here is what each sector demands.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {islamabadAreas.map(area => (
              <Link key={area.name} to={area.link} className="metric-card group flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-semibold text-heading group-hover:text-primary transition-colors text-sm">{area.name}</h3>
                  </div>
                  <span className="text-[10px] rounded-full bg-primary/10 text-primary px-2 py-0.5 font-medium shrink-0 ml-2">{area.sector}</span>
                </div>
                <p className="text-xs text-body leading-relaxed">{area.insight}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 8. RESULTS ══ */}
      <section className="section-padding" aria-label="Results from NG Digital Islamabad campaigns">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="section-eyebrow mb-3">Proven Results</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What NG Digital Campaigns Deliver in Islamabad's Market
            </h2>
            <p className="text-body">Figures from real campaigns. Every number below is backed by Google Search Console data available on request.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-8">
            {islamabadResults.map(r => (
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

      {/* ══ 9. SERVICES — Islamabad-contextualised ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO services for Islamabad businesses">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              SEO Services Built for Islamabad's Verticals
            </h2>
            <p className="text-body">Every service below is described through the lens of how it applies in Islamabad's knowledge economy — not as a generic capability list.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {islamabadServices.map(s => (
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

      {/* ══ 10. FAQ — Islamabad-specific only ══ */}
      <section className="section-padding" aria-label="FAQ SEO agency Islamabad">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About SEO in Islamabad's Market
            </h2>
            <p className="text-body">These answers are specific to Islamabad's search landscape — not generic SEO FAQ content that applies to any city.</p>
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

      {/* ══ 11. CROSS-LINKS ══ */}
      <section className="section-padding surface-sunken" aria-label="NG Digital services Pakistan">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">NG Digital Across Pakistan</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">Related NG Digital Services</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "SEO Agency Rawalpindi", href: "/seo-agency-rawalpindi", sub: "Twin-city bilingual SEO" },
                { label: "SEO Agency Lahore", href: "/seo-agency-lahore", sub: "IT corridor + real estate" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Full agency HQ" },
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
                <strong className="text-heading">Need full pricing, packages, and methodology?</strong>{" "}
                Everything is on the main{" "}
                <Link to="/seo-agency-karachi" className="text-primary font-semibold hover:underline">NG Digital agency page →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Ready to Dominate Islamabad's Search Results?" />
    </main>
  </Layout>
);

export default SeoAgencyIslamabad;
