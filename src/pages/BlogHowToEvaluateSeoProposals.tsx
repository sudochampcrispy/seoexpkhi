import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { personSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import BlogWrapper from "@/components/BlogWrapper";
import {
  ArrowLeft, Calendar, Clock, User, CheckCircle2, XCircle,
  ArrowRight, AlertTriangle, FileText, Search, Link2,
  BarChart3, Clock3, Shield, Info,
} from "lucide-react";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "Blog", url: "https://seoexpertinkarachi.com/blog" },
  { name: "How to Evaluate an SEO Proposal", url: "https://seoexpertinkarachi.com/blog/how-to-evaluate-seo-proposals" },
]);
const webPage = buildWebPage({
  name: "How to Evaluate an SEO Proposal in Pakistan — Complete Guide",
  description: "How to evaluate an SEO proposal in Pakistan — anatomy of a legitimate proposal, 12 diagnostic questions, how to compare two proposals, what to negotiate, Pakistan-specific language traps, and what to demand in writing before signing.",
  url: "https://seoexpertinkarachi.com/blog/how-to-evaluate-seo-proposals",
});
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "How to Evaluate an SEO Proposal in Pakistan — Complete Guide",
  description: "Complete guide to evaluating SEO proposals in Pakistan — the anatomy of a legitimate proposal, 12 diagnostic questions, how to compare proposals side by side, Pakistan-specific red flags, and what to negotiate before signing.",
  author: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: [
      "https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist",
      "https://www.youtube.com/@naveedganatra",
    ],
  },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  datePublished: "2026-03-01",
  dateModified: "2026-03-22",
  mainEntityOfPage: "https://seoexpertinkarachi.com/blog/how-to-evaluate-seo-proposals",
  keywords: ["how to evaluate SEO proposal Pakistan", "SEO proposal red flags", "SEO proposal checklist Karachi", "SEO contract checklist Pakistan"],
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should a legitimate SEO proposal include in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A legitimate SEO proposal in Pakistan must contain eight specific sections: (1) A technical audit summary referencing your actual website — not a generic site health description. (2) A keyword strategy showing your target terms mapped to search intent (informational, commercial, transactional) with monthly search volume and competition levels named. (3) A written monthly deliverable list specifying what work gets done, how many content pieces are produced, how many links are acquired, and what gets reported. (4) A link building plan naming specific Pakistani publications they will target with their approximate domain rating. (5) A content strategy showing topical authority clusters — not just 'blog posts.' (6) A realistic timeline with month-by-month milestones for ranking movements. (7) Reporting specifications showing what the monthly report contains and how keyword positions and organic CTR (the percentage of searchers who click your listing when it appears) are tracked. (8) Contract terms covering notice period, ownership of content and links, and what happens to data access when the engagement ends.",
      },
    },
    {
      "@type": "Question",
      name: "How do you tell if an SEO proposal is a template or genuinely researched?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A genuinely researched SEO proposal shows six signals that a template cannot fake: (1) It names specific pages on your website that have problems — a technical audit finding that references your actual URLs, not generic site health language. (2) It names your actual competitors by domain name and describes their current ranking positions for your target keywords. (3) It includes keyword research that shows your specific search landscape — monthly volumes, competition levels, and search intent classification for your actual keyword targets. (4) The proposed content topics are about your actual industry and business, not placeholder examples. (5) The link building targets include Pakistani publications that are actually relevant to your industry, not generic high-DA directories. (6) The timeline accounts for your domain's current situation — a 6-year-old domain with existing content gets different timeline projections than a new domain.",
      },
    },
    {
      "@type": "Question",
      name: "What should I negotiate in an SEO proposal before signing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Four things are always worth negotiating in an SEO proposal in Pakistan: First, a performance exit clause — if agreed keyword position milestones are not met by month 4 or 5, you can exit without penalty. A confident provider accepts this because they expect to deliver. Second, a 30-day notice period rather than 3 to 6 months minimum — long minimums protect the provider, not you. Third, a written first-month deliverable list attached to the contract as a schedule — so what gets delivered in month 1 is contractually specific. Fourth, explicit written confirmation that all content published and all links acquired belong to your business on delivery — not subject to any licensing arrangement. The response to these negotiation requests tells you a great deal: a provider who refuses accountability clauses is revealing their confidence level in their own delivery.",
      },
    },
    {
      "@type": "Question",
      name: "How do you compare two SEO proposals side by side?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compare two SEO proposals across five dimensions, not just price: First, deliverable specificity — which proposal itemises exactly what gets done each month versus which uses vague category descriptions. The more specific proposal has done more thinking about your campaign. Second, link building quality — which proposal names specific publications with domain ratings versus which promises volume without naming sources. Third, content depth — which proposal describes topical authority clusters aligned to your keyword targets versus which promises 'blog posts' generically. Fourth, reporting standards — which proposal commits to keyword position tracking per specific term versus which describes 'analytics reports.' Fifth, contract accountability — which proposal includes performance clauses and 30-day notice versus which requires 6-month minimum. Score each proposal across these five dimensions and the better choice becomes clear regardless of price.",
      },
    },
    {
      "@type": "Question",
      name: "What Pakistan-specific language in an SEO proposal is a red flag?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pakistan-specific proposal language that signals a problem: 'We will target 100+ keywords' — more keywords does not mean better strategy; a focused keyword architecture built around search intent and topical authority clusters outperforms keyword list inflation. 'We build 50 white-hat links per month' without naming sources — at PKR 30,000 to 50,000 per quality Pakistani publication link, this volume claim is economically impossible at most Pakistani SEO price points. 'Guaranteed page 1 rankings within 60 days' — manipulative tactics can produce short-term position spikes that collapse; legitimate organic CTR gains on competitive terms take 3 to 6 months minimum. 'Our proprietary SEO system' with no explanation of what it does — this is sales language designed to create mystique around a generic process. 'Full digital marketing including SEO, social, PPC, and web design' at PKR 20,000/month — no organisation can deliver quality across all these disciplines at this price point.",
      },
    },
  ],
};

/* ─── Anatomy of a legitimate proposal ─── */
const proposalAnatomy = [
  {
    section: "Technical audit summary",
    icon: Search,
    mustContain: "References to specific pages on your website — URLs, not generic descriptions. Lists actual problems found: slow pages named by URL, missing schema on specific page types, indexation issues with specific counts. Prioritises fixes by business impact — Core Web Vitals failures that affect ranking are distinguished from lower-priority cosmetic issues.",
    redFlag: "Generic site health language that could apply to any website. 'Your site needs technical improvements' without naming what or where. Automated tool output pasted without human analysis.",
    whyMatters: "An audit written about your specific site proves the provider looked at it before writing the proposal. A generic description proves they did not. The depth of the audit finding also tells you the depth of technical SEO knowledge you are buying.",
  },
  {
    section: "Keyword strategy with search intent mapping",
    icon: BarChart3,
    mustContain: "Target keywords grouped by search intent — informational (someone learning), commercial (someone evaluating), transactional (someone ready to buy). Monthly search volume and competition level for each. An explanation of why these keywords represent real business value, not just traffic.",
    redFlag: "'High-volume, low-competition keywords' with no specifics. A keyword list with no intent classification means the provider does not understand that organic CTR varies dramatically by intent type — transactional keywords convert; informational keywords educate. Targeting the wrong intent type for a commercial page wastes the entire effort, and assigning two pages to the same keyword creates keyword cannibalization — where Google cannot decide which page to rank and suppresses both.",
    whyMatters: "Search intent alignment is the most important factor in whether organic traffic converts. A proposal that ignores intent is a proposal for traffic that does not generate business.",
  },
  {
    section: "Written monthly deliverable list",
    icon: FileText,
    mustContain: "Specific work items for each month: number of pages optimised, number of content pieces with minimum word counts and topic scope, number of links with minimum domain rating, technical fixes scheduled, and what the monthly report contains. Deliverables should be quantified, not described in categories.",
    redFlag: "'Comprehensive SEO services including on-page, off-page, and technical optimisation.' This is a category list, not a deliverable list. It commits to nothing specific and gives you no basis for holding the provider accountable when review time comes.",
    whyMatters: "The deliverable list is your contract's enforcement mechanism. Vague deliverables mean vague accountability. When you want to evaluate whether month 3 delivered what was promised, you need specific numbers to compare against — not category descriptions.",
  },
  {
    section: "Link building plan with named publications",
    icon: Link2,
    mustContain: "Specific Pakistani publications they will target: ProPakistani, TechJuice, Dawn.com, industry-specific sites. Domain rating of each target. Whether links will be acquired through guest posts, digital PR, or editorial outreach. Realistic monthly volume — 3 to 8 quality links per month is honest; 50 links per month is not.",
    redFlag: "Volume claims ('50 links/month') without naming sources. 'High-authority white-hat links' with no specifics. The economics of high-DR Pakistani publication links (PKR 15,000 to 50,000 per placement) make high-volume claims mathematically impossible at most Pakistani price points. High volume = low quality = link profile risk.",
    whyMatters: "Link equity — the authority value that passes from one website to yours through a link — flows from the domain rating and relevance of the linking site. One contextual link from ProPakistani (DR 70+) passes more authority to your site than 100 directory links. A proposal that hides link quality behind volume claims is planning to deliver the latter.",
  },
  {
    section: "Content strategy showing topical clusters",
    icon: FileText,
    mustContain: "A topical authority plan — not a list of blog post titles, but a cluster architecture showing a pillar page on your main topic supported by related supporting pages. Topics should be mapped to keyword targets and search intent. Word counts per piece should be specified. Who writes the content (senior writer, junior writer, or AI with editing) should be disclosed.",
    redFlag: "'We will write 4 blog posts per month about your industry.' No topics, no intent mapping, no word counts, no quality indication. Content without topical authority planning is noise — it adds pages to your site without building Google's understanding of what you are authoritative on.",
    whyMatters: "Topical authority is how Google decides which sites deserve to rank for a topic. A single well-written pillar page with supporting cluster content — including the E-E-A-T signals Google requires in professional and YMYL categories — signals more expertise than 20 disconnected articles. A proposal that treats content as volume rather than architecture is not building topical authority — it is producing content for the sake of activity.",
  },
  {
    section: "Realistic timeline with milestones",
    icon: Clock3,
    mustContain: "Month-by-month projections: what technical fixes are done by when, when first content goes live, when first links are acquired, when to expect initial position movements on long-tail terms, when to expect competitive keyword movement. Different timelines for different keyword types — local searches move faster than national commercial queries.",
    redFlag: "'Results in 30 days.' 'Page 1 in 60 days.' These claims are either dishonest or require manipulative tactics that produce short-term spikes followed by organic CTR collapse and potential penalties. Legitimate organic rankings on competitive terms take 3 to 6 months to appear after the work begins. Anyone claiming faster has either misunderstood what you are competing against or is planning to fake it.",
    whyMatters: "Timeline honesty is a direct proxy for methodology honesty. A provider who tells you what you want to hear about timeline is telling you what you want to hear about everything else.",
  },
  {
    section: "Reporting specification",
    icon: BarChart3,
    mustContain: "Specific metrics tracked: keyword positions week-by-week for every target term, organic CTR by page from Google Search Console (not third-party estimates), organic traffic trend, links acquired with DR of each, technical health status. A sample report — even anonymised — should be available on request.",
    redFlag: "'Monthly analytics report with full data.' What data? From which tools? A report that tracks impressions and total sessions without tracking keyword positions is hiding whether the SEO is working. Organic CTR can only be measured accurately from Google Search Console — a provider who reports from third-party tools is not reading the authoritative data source.",
    whyMatters: "Your ability to evaluate whether the work is producing results depends entirely on what the monthly report measures. A report that tracks the right metrics makes underperformance immediately visible. A report that tracks vanity metrics makes it invisible for months.",
  },
  {
    section: "Contract terms",
    icon: Shield,
    mustContain: "Notice period of 30 days maximum. No penalty for early termination after the minimum period. Explicit statement that all content published and all links acquired are the client's property. Full data access (Google Analytics, Search Console, GBP) throughout and retained by client on exit. What happens to disavow files if submitted.",
    redFlag: "6 to 12-month minimum contracts with no performance exit clause. Penalty fees for early termination. Ambiguous ownership language for content. Accounts created under the agency's Google credentials rather than yours. Any of these protect the provider — not you.",
    whyMatters: "Contract terms define your risk exposure if the relationship fails. The more protective the contract is for the provider, the more risk you carry. A confident provider who expects to deliver has no need to lock you in.",
  },
];

/* ─── The template vs tailored test ─── */
const templateSignals = [
  { signal: "References your actual domain by URL at least once in the proposal body", tailored: true },
  { signal: "Names at least two of your actual competitors by domain", tailored: true },
  { signal: "Includes keyword research showing your specific search landscape", tailored: true },
  { signal: "Lists content topics that are specifically about your industry", tailored: true },
  { signal: "The timeline accounts for your domain's current authority level", tailored: true },
  { signal: "The proposed link building targets include publications relevant to your sector", tailored: true },
  { signal: "Mentions a specific problem found on your site during pre-proposal review", tailored: true },
  { signal: "Could have the business name changed and be sent to any other client unchanged", tailored: false },
  { signal: "Uses phrases like 'your industry' or 'your business' without filling in what they actually are", tailored: false },
  { signal: "Lists the same set of keywords regardless of what you discussed in the initial meeting", tailored: false },
];

/* ─── 12 diagnostic questions ─── */
const twelveQuestions = [
  {
    n: "01", category: "Keywords",
    q: "Which specific keywords are you targeting — and what is the search intent behind each?",
    reveals: "Whether the provider has researched your actual competitive landscape and understands that organic CTR differs dramatically by intent type. Targeting informational intent pages with commercial CTAs produces traffic that does not convert. Targeting transactional intent pages for a topic you are not authoritative on produces no rankings at all.",
    good: "Names specific keywords with monthly volumes, classifies each by intent, and explains which pages on your site each keyword should be assigned to.",
    weak: "'We'll target your main keywords' or a list with no intent classification or search volume data.",
  },
  {
    n: "02", category: "Deliverables",
    q: "What specifically gets delivered in month 1 — with dates?",
    reveals: "Whether there is a real execution plan behind the proposal or a sales document. Month 1 work is fully knowable before the contract starts — the audit, GBP optimisation, title tags, meta descriptions. If a provider cannot specify month 1 work before signing, they have not planned it.",
    good: "Audit delivered by [specific date], GBP fully optimised by [date], title tags on [X pages] updated by [date], first content brief completed by [date].",
    weak: "'We'll audit your site and begin optimisation in month 1.' No dates, no specific outputs.",
  },
  {
    n: "03", category: "Link Building",
    q: "Which specific publications will you target for links — and what is their domain rating?",
    reveals: "Whether link building is real outreach targeting link equity from authoritative domains, or directory submissions and low-DR placements that produce no meaningful authority signal. The domain rating of target publications is the single most important number in any link building plan.",
    good: "Names ProPakistani (DR 72), TechJuice (DR 58), or sector-specific publications with verifiable DRs, and explains whether links will be editorial, guest post, or digital PR.",
    weak: "'We build high-quality white-hat links' with no publication names. Or volume claims ('50 links/month') that are economically impossible at quality level.",
  },
  {
    n: "04", category: "Content",
    q: "Show me the topical authority cluster you are planning for my site — not just a list of blog titles.",
    reveals: "Whether content is being planned as topical authority architecture (pillar + cluster) or as disconnected articles produced for activity rather than ranking. A provider who understands topical depth can sketch the cluster structure immediately. One who does not will describe individual articles.",
    good: "Draws a pillar page on your core service with 6 to 8 supporting pages covering related subtopics, shows how internal links will flow, explains how this builds Google's understanding of your topical authority.",
    weak: "'We'll write 4 blog posts per month about your services.' No cluster structure, no topical planning.",
  },
  {
    n: "05", category: "Karachi Market",
    q: "How does your strategy address Urdu-language search demand for my business?",
    reveals: "Whether the provider understands that Karachi's search market is bilingual and that ignoring Urdu queries means ignoring a significant portion of local demand. For consumer-facing Karachi businesses, Urdu and Roman Urdu searches often represent 40 to 70% of total relevant search volume.",
    good: "Describes a bilingual keyword architecture — English targets for the service/product, Urdu targets for local discovery queries, Roman Urdu targets for mobile-dominant searches — with content planned for each.",
    weak: "No mention of Urdu, or 'we focus on English first and can add Urdu later.' For local Karachi businesses, this misses most of the market.",
  },
  {
    n: "06", category: "Reporting",
    q: "What does the monthly report track — and can I see a sample?",
    reveals: "Whether your campaign's progress will be measurable or invisible. A real report tracks keyword positions per term week-by-week, organic CTR per page from Google Search Console (not third-party estimates), and specifically which links were acquired with their domain ratings. A decorative report shows impressions and sessions.",
    good: "Provides a sample report (even anonymised) showing position tracking per keyword with movement highlighted, GSC organic CTR data, and a link acquisition log with DRs.",
    weak: "'Monthly analytics dashboard with full data.' No specifics, no sample available.",
  },
  {
    n: "07", category: "Algorithm Updates",
    q: "Which specific Google algorithm updates have affected your clients in the past 12 months — and what did you do?",
    reveals: "Whether the provider tracks algorithm changes systematically and has real client experience navigating them. Google released significant core updates in 2025 that affected different types of sites. An expert who cannot name the updates or describe specific client impacts has either never experienced them or is not paying attention.",
    good: "Names a specific update, describes which client page types were affected, explains the diagnostic process (checking which pages lost positions, identifying the content quality gap), and describes the specific changes that recovered rankings.",
    weak: "'We monitor all Google updates and keep your site compliant.' No specific update named, no client impact described.",
  },
  {
    n: "08", category: "Execution",
    q: "Who specifically does the keyword research, content optimisation, and link outreach on my campaign?",
    reveals: "Whether the person presenting the proposal is the person doing the work. In agency structures, senior knowledge is often replaced by junior execution after signing. Knowing the specific team member for each discipline — and being able to evaluate their credentials — tells you the actual quality level you are purchasing.",
    good: "Names the person responsible for each area, can arrange a brief call with the person who will run the campaign before signing, or honestly explains the execution structure.",
    weak: "'Our experienced team handles all aspects.' No names, no credentials, no ability to meet the actual strategist.",
  },
  {
    n: "09", category: "Timeline",
    q: "What is a realistic position movement expectation for my primary keyword at 3 months and 6 months?",
    reveals: "Whether timeline promises are honest or designed to close the sale. For competitive terms, position 1 in 3 months is not achievable through legitimate means. For long-tail local searches, significant movement in 3 months is realistic. A provider who can give differentiated projections per keyword type understands the mechanics; one who gives uniform optimistic promises does not.",
    good: "Distinguishes between keyword types — 'your neighbourhood-level searches should show movement by month 3; your national commercial terms are a 6-to-9 month target based on current competition.' Ties projections to observable factors like competitor domain authority and content depth.",
    weak: "'Page 1 within 60 days for all keywords.' Or the opposite — vague disclaimers without any projections at all.",
  },
  {
    n: "10", category: "Ownership",
    q: "Who owns the content and links after the engagement ends — and is that in the contract?",
    reveals: "Whether you are building an asset or renting one. All content published on your domain belongs to you regardless of who wrote it. All links pointing at your domain continue existing after the engagement ends. But some providers create content in their own CMS systems or build links through accounts they control — which means the asset disappears when you leave.",
    good: "Confirms in writing: all content published on your domain is yours on delivery, all links acquired pointing at your domain remain in place permanently, full access to all Google properties is retained by you throughout and after.",
    weak: "Vague about content ownership, mentions 'our content management system,' or refuses to put ownership language in the contract explicitly.",
  },
  {
    n: "11", category: "Tailoring",
    q: "What specific problem did you find on my website when you reviewed it before writing this proposal?",
    reveals: "Whether the proposal was written after actually looking at your site, or assembled from a template. This question cannot be answered by someone who did not review your site. A genuine answer names a specific URL, a specific issue, and explains why it matters for your keyword targets.",
    good: "Names a specific page with a specific problem — 'your service page for X is not indexed, which means it cannot rank for Y' — or describes a specific content gap visible from a basic competitor comparison.",
    weak: "A generic answer about common SEO problems, or any answer that does not reference your specific site. If the provider did not look at your site before proposing, they will not look at it carefully after signing.",
  },
  {
    n: "12", category: "Accountability",
    q: "Will you accept a performance clause — exit rights if keyword positions have not improved by month 4?",
    reveals: "The single most direct test of a provider's confidence in their own delivery. A provider who builds legitimate SEO knows that 4 months of honest work produces measurable directional movement on at least some keyword targets. One who refuses any accountability clause is telling you they do not expect to perform.",
    good: "Agrees to a performance clause defining specific measurable milestones — positions tracked per keyword, what improvement constitutes 'progress,' and what the exit terms are if milestones are not met.",
    weak: "Refuses entirely, or says 'SEO takes time so we cannot guarantee positions.' SEO does take time — that is not a reason to refuse measurement of directional progress.",
  },
];

/* ─── How to compare two proposals ─── */
const comparisonDimensions = [
  { dimension: "Deliverable specificity", question: "Which proposal tells you exactly what gets done each month vs which uses category descriptions?", weight: "High — this determines whether you can hold either provider accountable" },
  { dimension: "Link building quality signals", question: "Which proposal names specific target publications with domain ratings vs which promises volume without sources?", weight: "High — domain rating of target publications determines the link equity you receive" },
  { dimension: "Content architecture", question: "Which proposal shows topical authority cluster planning vs which lists generic blog topics?", weight: "High — topical depth determines whether content builds organic CTR over time or sits unread" },
  { dimension: "Keyword intent mapping", question: "Which proposal classifies keywords by search intent vs which lists keywords without intent analysis?", weight: "Medium-high — intent alignment determines whether traffic converts" },
  { dimension: "Reporting standards", question: "Which proposal commits to keyword position tracking per specific term from GSC vs which describes analytics reports?", weight: "Medium — reporting quality determines whether you can detect underperformance early" },
  { dimension: "Contract accountability", question: "Which proposal includes a performance exit clause and 30-day notice vs which requires 6-month minimum?", weight: "Medium — contract terms determine your risk if the relationship fails" },
];

/* ─── What to demand in writing before signing ─── */
const demandInWriting = [
  { item: "First-month deliverable list attached as a schedule to the contract", why: "Ensures the proposal's promises translate to contractual specifics, not just sales commitments." },
  { item: "Named person responsible for keyword research, content, and link outreach on your account", why: "Prevents the bait-and-switch where the senior seller is replaced by junior execution after signing." },
  { item: "Confirmation that all content and links are your property on delivery", why: "Protects your SEO asset if the engagement ends — without this, some providers can walk away with the work." },
  { item: "Full Google Search Console, Analytics, and GBP access under your Google account throughout", why: "Ensures you retain access to your own data if the engagement ends badly." },
  { item: "Performance clause: measurable position milestones by month 4 or 5 with exit rights", why: "Creates mutual accountability and filters out providers who know they cannot deliver." },
  { item: "30-day notice period after any minimum period — no penalty for clean termination", why: "Reduces your risk exposure. Long lock-ins protect the provider, not you." },
];

/* ─── BlogWrapper data ─── */
const blogTldr = "A legitimate SEO proposal is tailored to your specific site — it diagnoses your current problems before recommending solutions. The fastest way to expose a template proposal is the template test: ask the provider to name one specific issue they found on your site before sending the proposal. If they cannot, the proposal was written without looking at your site. Evaluate proposals across 8 sections — situation analysis, keyword strategy, technical audit, content plan, link building, timeline, reporting, and pricing — and score each section against the 12 diagnostic questions in this guide.";
const blogTakeaways = [
  "The fastest diagnostic: ask what specific issue they found on your site — a genuine proposal cannot exist without a real site diagnosis first.",
  "Keyword strategy must classify every target query by search intent — proposals listing keywords without intent classification will optimise for the wrong pages.",
  "Link building section must name target publication types and minimum domain rating thresholds — volume without quality context is a red flag.",
  "Timeline must show month-by-month milestones tied to specific deliverables — not a single '3–6 months for results' statement.",
  "Demand these in writing before signing: GSC owner access on day 1, monthly keyword position reports, 30-day exit clause, and named deliverables per month.",
];
const blogToc = [
  { id: "template-test", label: "The template vs tailored test — fastest diagnostic" },
  { id: "anatomy", label: "8-section proposal anatomy — must-contain per section" },
  { id: "questions", label: "12 diagnostic questions with strong vs weak answers" },
  { id: "comparison", label: "6-dimension comparison framework" },
  { id: "demand-in-writing", label: "6 things to demand in writing before signing" },
  { id: "faq", label: "Frequently asked questions" },
];
const blogRelated = [
  { title: "10 Red Flags of a Fake SEO Expert in Pakistan", href: "/blog/seo-red-flags-pakistan", category: "Hiring Guide", readTime: "15 min" },
  { title: "SEO Expert vs SEO Agency — Which Model Wins?", href: "/blog/seo-expert-vs-seo-agency", category: "Hiring Guide", readTime: "12 min" },
  { title: "The Real ROI of Hiring an SEO Expert in Pakistan", href: "/blog/roi-of-hiring-seo-expert", category: "ROI", readTime: "12 min" },
];

const BlogHowToEvaluateSeoProposals = () => (
  <Layout>
    <SeoHead
      title="How to Evaluate an SEO Proposal in Pakistan — Complete Guide"
      description="How to evaluate an SEO proposal in Pakistan — the anatomy of a legitimate proposal, 12 diagnostic questions, the template vs tailored test, how to compare two proposals, and what to demand in writing before signing."
      canonical="https://seoexpertinkarachi.com/blog/how-to-evaluate-seo-proposals"
    />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />
    <JsonLd data={personSchema} />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />

    <main>

      {/* ── Header ── */}
      <section className="section-padding surface-sunken" aria-label="Article header">
        <div className="section-container max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary mb-4">
            Hiring Guide · Pakistan SEO
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
            How to Evaluate an SEO Proposal in Pakistan — Complete Guide
          </h1>
          <p className="text-lg text-body mb-5">
            You have asked for proposals and now three documents are sitting in your inbox. They all look professional. They all promise results. The prices are different. The deliverables lists are formatted differently but say similar things. This is the moment where most Pakistani businesses make the wrong choice — because they evaluate proposals by comparing what is written rather than testing whether what is written is real.
          </p>
          <p className="text-base text-body mb-5">
            This guide gives you the complete framework for that evaluation: the anatomy of a legitimate proposal and what each section must contain, the test that distinguishes a tailored proposal from a template sent to hundreds of businesses, 12 diagnostic questions that reveal whether each provider knows what they are doing, how to compare two proposals side by side, and exactly what to demand in writing before the contract starts.
          </p>
          <p className="text-base text-body mb-6">
            This goes deeper than the <Link to="/how-to-hire-seo-expert-karachi" className="text-primary hover:underline">hiring guide's proposal scoring framework</Link> — that covers how to score a proposal. This covers how to read one.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-subtle">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> Naveed Ganatra</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> March 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 14 min read</span>
          </div>
        </div>
      </section>

      <BlogWrapper
        category="The"
        readTime="15 min"
        date="March 2026"
        tldr={blogTldr}
        keyTakeaways={blogTakeaways}
        tocSections={blogToc}
        relatedPosts={blogRelated}
      >

      {/* ── 1. The template vs tailored test ── */}
      <section className="section-padding" aria-label="How to tell if an SEO proposal is a template">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Is the First Thing to Check Before Reading Any Proposal?
          </h2>
          <p className="text-body mb-4">
            Before you read the deliverables or look at the price, run this test: did the provider actually look at your website before writing this proposal? This single question filters out roughly half of all Pakistani SEO proposals before you spend time evaluating them in detail.
          </p>
          <p className="text-body mb-6">
            A genuine proposal takes 2 to 4 hours to research and write — reviewing your site, running a basic technical check, looking at your competitors' keyword positions, and building an approach specific to your situation. A template takes 10 minutes — change the business name, adjust the price, send. Both can look professional. The content is what differs.
          </p>
          <div className="rounded-xl border overflow-hidden mb-6">
            <div className="px-4 py-3 surface-sunken border-b">
              <p className="text-xs font-bold uppercase tracking-wide text-subtle">Tailored vs template — 10 signals</p>
            </div>
            <div className="divide-y divide-border">
              {templateSignals.map((ts, i) => (
                <div key={ts.signal} className={`px-4 py-3 flex items-start gap-3 ${i % 2 === 0 ? "" : "surface-sunken"}`}>
                  {ts.tailored
                    ? <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                    : <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  }
                  <div className="flex-1">
                    <p className="text-sm text-body">{ts.signal}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${ts.tailored ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {ts.tailored ? "Tailored signal" : "Template signal"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-body">
                <strong className="text-heading">If a proposal fails 3 or more template signals:</strong> Do not invest time evaluating the rest. Ask the provider to review your site specifically and return with a tailored proposal. A provider who cannot or will not do this is telling you the quality of attention your campaign will receive after you sign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Anatomy of a legitimate proposal ── */}
      <section className="section-padding surface-sunken" aria-label="What a legitimate SEO proposal must contain">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Does a Legitimate SEO Proposal Contain — Section by Section?
          </h2>
          <p className="text-body mb-6">
            Eight sections must be present in any legitimate SEO proposal. Each section has a specific job — not aesthetic, not impressive-looking, but functionally necessary for you to evaluate whether the provider knows what they are doing and can be held accountable for what they promise. Here is what each section must contain and what its absence or vagueness signals.
          </p>
          <div className="space-y-5">
            {proposalAnatomy.map((pa, i) => (
              <div key={pa.section} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <pa.icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-semibold text-heading text-sm">Section {i + 1}: {pa.section}</h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-2">Must contain</p>
                      <p className="text-sm text-body leading-relaxed">{pa.mustContain}</p>
                    </div>
                    <div className="rounded-lg bg-red-50/40 border border-red-200 p-3">
                      <p className="text-xs font-bold text-red-700 mb-1 flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" /> Red flag version
                      </p>
                      <p className="text-xs text-body leading-relaxed">{pa.redFlag}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border-l-4 border-primary/30 bg-primary/3 pl-4 pr-3 py-2">
                    <p className="text-xs font-bold text-primary mb-0.5">Why this section matters</p>
                    <p className="text-xs text-body leading-relaxed">{pa.whyMatters}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. 12 diagnostic questions ── */}
      <section className="section-padding" aria-label="12 questions to ask about any SEO proposal Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Are the 12 Questions That Reveal Whether a Proposal Is Real?
          </h2>
          <p className="text-body mb-6">
            A proposal is a sales document. It is written to secure your agreement. The questions below turn a sales conversation into an accountability conversation — each one is designed to reveal something specific about the provider's knowledge, preparation, and honesty. Ask them in a follow-up call or email after receiving the proposal.
          </p>
          <div className="space-y-4">
            {twelveQuestions.map(q => (
              <div key={q.n} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-4 border-b flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0 mt-0.5">{q.n}</span>
                  <div className="flex-1">
                    <span className="text-xs bg-muted text-subtle px-2 py-0.5 rounded mr-2">{q.category}</span>
                    <p className="font-semibold text-heading text-sm leading-relaxed mt-1">"{q.q}"</p>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">What this question reveals</p>
                    <p className="text-sm text-body leading-relaxed">{q.reveals}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-green-50/40 border border-green-200 p-3">
                      <p className="text-xs font-bold text-green-700 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Strong answer
                      </p>
                      <p className="text-xs text-body leading-relaxed">{q.good}</p>
                    </div>
                    <div className="rounded-lg bg-red-50/40 border border-red-200 p-3">
                      <p className="text-xs font-bold text-red-700 mb-1 flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" /> Weak answer
                      </p>
                      <p className="text-xs text-body leading-relaxed italic">{q.weak}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. How to compare two proposals ── */}
      <section className="section-padding surface-sunken" aria-label="How to compare two SEO proposals side by side">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            How Do You Compare Two SEO Proposals Side by Side?
          </h2>
          <p className="text-body mb-6">
            Price is the wrong primary comparison point. A PKR 50,000/month proposal with specific deliverables, named link targets, and topical authority content planning is a better investment than a PKR 35,000/month proposal with vague categories. These six dimensions create a structured comparison that makes the better choice clear regardless of price.
          </p>
          <div className="space-y-4">
            {comparisonDimensions.map((cd, i) => (
              <div key={cd.dimension} className="metric-card">
                <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                  <h3 className="font-semibold text-heading text-sm">{i + 1}. {cd.dimension}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded shrink-0">{cd.weight.split(' — ')[0]}</span>
                </div>
                <p className="text-sm text-body mb-1">{cd.question}</p>
                <p className="text-xs text-subtle">{cd.weight.split(' — ')[1] || ''}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-sm text-body">
              <strong className="text-heading">The pattern to look for:</strong> A provider who scores well on deliverable specificity, link quality, and content architecture — even at a higher price — is building an asset that grows in organic CTR and topical authority over time. A provider who scores well only on price is selling execution at the lowest cost, which in SEO means the lowest quality of work applied to the most important channel in your business.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. What to demand in writing ── */}
      <section id="demand-in-writing" className="section-padding" aria-label="What to demand in writing before signing SEO contract Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Should You Demand in Writing Before Signing — Not Just Verbally?
          </h2>
          <p className="text-body mb-6">
            Verbal commitments in a sales meeting mean nothing after the contract is signed. These six items must be in writing — either in the contract itself or attached as a schedule — before you commit. Each protects a specific aspect of your investment.
          </p>
          <div className="space-y-3">
            {demandInWriting.map((item, i) => (
              <div key={item.item} className="metric-card flex items-start gap-4">
                <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">{item.item}</p>
                  <p className="text-sm text-body leading-relaxed">{item.why}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/30 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-body">
                <strong className="text-heading">A provider who refuses to put any of these in writing</strong> is telling you something important about how they plan to handle the relationship when it becomes difficult. Confident providers who deliver welcome accountability. Providers who know their delivery is uncertain resist it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ── */}
      <section className="section-padding surface-sunken" aria-label="FAQ evaluating SEO proposals Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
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

      {/* ── 7. CTA ── */}
      <section className="section-padding" aria-label="Next steps after evaluating proposals">
        <div className="section-container max-w-3xl">
          <div className="metric-card border-primary/20 bg-primary/5 mb-6">
            <h2 className="font-bold text-heading text-base mb-2">
              Apply This Framework to NG Digital — We Welcome Every Question
            </h2>
            <p className="text-sm text-body mb-4">
              Every proposal from <Link to="/" className="text-primary hover:underline">NG Digital</Link> answers all 12 questions above before you ask. It names your actual domain, your actual competitors, your specific keyword targets with intent mapping, the publications we will target with their domain ratings, and the topical authority cluster we will build. The <Link to="/how-to-hire-seo-expert-karachi" className="text-primary hover:underline">full hiring guide</Link> gives you the complete proposal scoring framework for any provider.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                Request a Proposal from NG Digital <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/how-to-hire-seo-expert-karachi" className="btn-ghost text-sm">Full Hiring Due Diligence →</Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — 10+ years, verifiable results" },
              { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "Proposal scoring + contract checklist" },
              { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "Budget tiers and hidden costs" },
              { label: "10 Red Flags to Avoid", href: "/blog/seo-red-flags-pakistan", sub: "Spot fake providers before you pay" },
              { label: "Freelance vs Agency", href: "/freelance-seo-expert-karachi", sub: "Which model fits your business" },
              { label: "Credentials Explained", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually mean" },
            ].map(l => (
              <Link key={l.label} to={l.href} className="metric-card text-center group">
                <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                <p className="text-xs text-subtle">{l.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </BlogWrapper>

      <CtaBanner heading="Get a Proposal That Answers Every Question on This List — Before You Ask" />
    </main>
  </Layout>
);

export default BlogHowToEvaluateSeoProposals;
