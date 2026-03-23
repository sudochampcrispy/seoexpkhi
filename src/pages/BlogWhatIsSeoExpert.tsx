import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { personSchema, buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import BlogWrapper from "@/components/BlogWrapper";
import {
  ArrowLeft, Calendar, Clock, User, CheckCircle2, XCircle,
  ArrowRight, Search, BarChart3, Layers, Link2, Wrench, Globe,
} from "lucide-react";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "Blog", url: "https://seoexpertinkarachi.com/blog" },
  { name: "What is an SEO Expert", url: "https://seoexpertinkarachi.com/blog/what-is-an-seo-expert" },
]);
const webPage = buildWebPage({
  name: "What is an SEO Expert? Role, Tools, Skills and What They Actually Do",
  description: "The complete guide to what an SEO expert is — plain-language definition, title distinctions, monthly work breakdown, tools and why each matters, what a Karachi expert does differently, how expertise is built, scope limitations, and how to recognise genuine expertise.",
  url: "https://seoexpertinkarachi.com/blog/what-is-an-seo-expert",
});
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "What is an SEO Expert? Role, Tools, Skills and What They Actually Do",
  description: "Complete guide to what an SEO expert is — definition, four title distinctions, real monthly work, tools and what each does, what a Karachi SEO expert does differently, expertise curve from year 1 to 10, honest scope limitations, and how to recognise genuine expertise.",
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
  mainEntityOfPage: "https://seoexpertinkarachi.com/blog/what-is-an-seo-expert",
  keywords: ["what is an SEO expert", "SEO expert definition", "SEO specialist Pakistan", "what does an SEO expert do", "SEO expert Karachi"],
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an SEO expert?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO expert is a professional who improves a website's organic visibility on search engines — primarily Google — without paying for ads. They do this across three interconnected areas: technical SEO (fixing problems that prevent Google from crawling and indexing the site correctly), content SEO (ensuring every page targets the right search intent — what a user is trying to accomplish when they type a query — with enough topical depth to rank above competitors), and link building (acquiring link equity from credible external sites, which Google uses as a proxy for authority and trust). A genuine SEO expert handles all three and is accountable for the organic traffic outcomes that result.",
      },
    },
    {
      "@type": "Question",
      name: "What tools does a professional SEO expert use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A professional SEO expert uses five core tool categories. First, Google Search Console — the only authoritative source of organic CTR (click-through rate) data, keyword impressions, indexation status, Core Web Vitals performance, and manual action notifications. This is free but is the most important tool in the set. Second, Ahrefs or SEMrush — for keyword research, competitor backlink analysis, domain rating assessment, and topical authority gap identification. These cost PKR 27,000 to 55,000 per month, which is why pricing below PKR 20,000/month for full-service SEO is economically impossible. Third, Screaming Frog — a desktop crawler that audits technical SEO issues: broken internal links, missing schema markup, duplicate content, crawl budget problems, and indexation errors. Fourth, Surfer SEO or similar content optimisation tools — for scoring content depth and E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) signal strength. Fifth, Google Analytics — for connecting organic traffic to actual business outcomes like leads, sales, and revenue.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an SEO expert and an SEO tool like Ahrefs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO tool collects and presents data. An SEO expert makes decisions with that data, executes changes on a real website, and takes responsibility for the outcomes. Ahrefs can show you that a competitor has 200 backlinks pointing at a page you are trying to outrank. It cannot tell you which of those links you should try to replicate, which publications are realistic targets for outreach, what content those publications prefer, how long outreach will take, or whether the investment makes sense given your domain authority starting point. Those judgments — and the execution that follows — are what you are paying an SEO expert for. A Pakistani business that buys an Ahrefs subscription and expects SEO results is like a business that buys a stethoscope and expects medical diagnosis. The tool is necessary but not sufficient.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an SEO expert, an SEO specialist, an SEO consultant, and an SEO manager?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Four meaningfully different scopes. An SEO expert handles all three disciplines — technical, content, and links — personally, with full accountability for campaign outcomes. An SEO specialist focuses on one discipline: a technical SEO specialist handles only site architecture, crawl budget, and schema; a content SEO specialist handles only topical authority building and search intent alignment; a link building specialist handles only link equity acquisition. An SEO consultant provides strategic direction — audits, keyword strategy, team training — without executing the campaign. An SEO manager is an in-house role managing either a team of specialists or the relationship with an external agency. In Pakistan, the title 'SEO expert' is used for all four roles, so asking which disciplines the person personally handles is the most important clarifying question before hiring.",
      },
    },
    {
      "@type": "Question",
      name: "What does an SEO expert do differently in Karachi compared to other markets?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Karachi SEO expert handles three requirements that most global SEO guides do not address. First, bilingual keyword architecture: Karachi's search market requires separate English, Urdu, and Roman Urdu keyword strategies for the same business — each layer has different search volume, different competition, and different search intent patterns. An English-only strategy captures at most 30 to 60% of total local search demand for most consumer-facing businesses. Second, the local competition advantage: most Karachi industries have very few competitors actively investing in SEO, which means a well-executed topical authority cluster can establish dominant positions in 6 to 9 months rather than the 18 to 24 months required in saturated Western markets. Third, Pakistan-specific technical challenges: shared hosting with slow server response times suppresses Core Web Vitals scores — Google's measure of page loading speed and interactivity — across a large portion of Pakistani websites, and addressing this is a higher-priority technical fix here than in markets with faster infrastructure.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to become a genuine SEO expert?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Genuine SEO expertise takes 3 to 5 years of active campaign management to develop, with consistent practice across different industries and campaign types. In year 1, a practitioner learns the mechanics — how Google indexes pages, how to run a technical audit, how keyword research works. In years 2 and 3, they develop judgment — understanding why the same tactic works in one industry and fails in another, how to diagnose ranking drops, how to build topical authority that compounds. Years 4 and 5 add breadth: working across markets, navigating multiple algorithm updates, developing pattern recognition that allows prediction of outcomes before they happen. Certifications can be earned in days. The judgment that comes from managing hundreds of campaigns across diverse industries and markets cannot be shortcut.",
      },
    },
    {
      "@type": "Question",
      name: "What can an SEO expert not do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Five honest limitations: First, they cannot guarantee specific Google rankings — Google's algorithm weighs hundreds of factors outside any practitioner's control. Anyone who guarantees positions is either dishonest or planning manipulative tactics. Second, they cannot produce immediate results — SEO takes 3 to 12 months depending on competition and domain authority starting point. Third, they do not write your content for you unless explicitly included — SEO strategy directs content, writing is a separate skill. Fourth, they cannot implement deep technical fixes without a developer — diagnosis and specification is the SEO expert's job, but implementation of complex code changes requires developer involvement. Fifth, running Google Ads, social media, and SEO simultaneously at equal quality depth is not realistic for one person — these are distinct disciplines each requiring dedicated expertise.",
      },
    },
  ],
};

/* ─── Title distinctions ─── */
const titleDistinctions = [
  {
    title: "SEO Expert",
    scope: "Handles all three disciplines: technical SEO, content strategy, and link equity acquisition",
    bestFor: "Businesses needing full-service SEO managed by one accountable specialist",
    typical: "Independent specialists or senior agency staff",
    pakistan: "What most Karachi SMBs need — one person with full campaign visibility and accountability",
  },
  {
    title: "SEO Specialist",
    scope: "Focuses on one area only — technical SEO, content SEO, or link building exclusively",
    bestFor: "Larger businesses with a team where each discipline has a dedicated person",
    typical: "In-house roles in marketing departments of mid-to-large businesses",
    pakistan: "Rare in Pakistan — most practitioners describe themselves as experts regardless of actual scope",
  },
  {
    title: "SEO Consultant",
    scope: "Provides strategy, audits, and direction — the client's team executes the recommendations",
    bestFor: "Businesses with in-house content and technical capacity but no senior SEO strategy",
    typical: "Senior independent practitioners; see the SEO consulting page for engagement types",
    pakistan: "Growing as Karachi businesses develop in-house digital teams who need strategic direction",
  },
  {
    title: "SEO Manager",
    scope: "Manages the SEO channel — either an in-house specialist team or external agency relationships",
    bestFor: "Larger businesses where SEO is a significant enough channel to need dedicated management",
    typical: "In-house role, usually reporting to a marketing director or CMO",
    pakistan: "Primarily found in large Pakistani corporates and enterprises with dedicated marketing teams",
  },
];

/* ─── Monthly work breakdown — deepened ─── */
const monthlyReality = [
  {
    week: "Week 1 — Data review and prioritisation",
    tasks: [
      "Open Google Search Console and review the past month — which pages gained positions, which dropped, and what the organic CTR data shows for each",
      "Check the index coverage report for any new crawl errors, de-indexed pages, or manual action notifications",
      "Review competitor activity — who moved up for your target keywords, what content they published, what links they acquired",
      "Build the priority list for the month based on what the data shows — not what was planned in month 1",
    ],
    context: "Week 1 is intelligence gathering. Every decision for the next three weeks comes from this data, not from a plan set in month 1 and never revisited. An expert who does not start here is executing without evidence.",
  },
  {
    week: "Week 2 — Technical and content execution",
    tasks: [
      "Implement the technical fixes from the priority list — Core Web Vitals issues, broken internal links, missing schema markup, crawl budget problems",
      "Review content pieces in production — verifying they target the right search intent, have sufficient topical depth, and avoid keyword cannibalization with existing pages",
      "Begin link outreach for the month — identifying target publications, writing pitches, following up on pending placements from previous months",
      "Update underperforming pages based on competitor gap analysis — what topical authority signals are competitors ranking above you using that you are not?",
    ],
    context: "Week 2 is the execution week. The three tracks — technical, content, and links — run simultaneously. Changes made this week will show their first Google response in 3 to 6 weeks.",
  },
  {
    week: "Week 3 — Monitoring and iteration",
    tasks: [
      "Check that content published in week 2 has been indexed — if not, diagnose why (crawl budget, robots.txt, noindex tag, internal linking gaps)",
      "Monitor any position movements from last month's work — the lag between SEO changes and Google's ranking response is typically 3 to 6 weeks",
      "Continue link outreach — a single quality link acquisition from a Pakistani publication takes 1 to 3 weeks from first contact to live placement",
      "Research keywords for next month's content cluster — finding topical authority gaps that recent position improvements have opened",
    ],
    context: "Week 3 is monitoring and forward planning. Good SEO is iterative — this week's observations directly shape next month's priority list.",
  },
  {
    week: "Week 4 — Reporting and strategy",
    tasks: [
      "Produce the monthly report — keyword positions per target term with week-on-week movement, organic CTR per page from Search Console, links acquired with their domain rating, technical health status, and what changed and why",
      "Set the priority list for next month based on this month's results — the compounding nature of topical authority means priorities shift as positions improve",
      "Client communication — explaining what the data shows, discussing strategy adjustments, answering questions with specifics not reassurances",
      "Tool maintenance — Ahrefs crawl refresh, competitor monitoring alert review, Search Console data export for records",
    ],
    context: "Week 4 produces the accountability document. A report that shows positions, organic CTR, and links with specifics is the difference between transparent SEO and a client left guessing whether the investment is working.",
  },
];

/* ─── Tools section ─── */
const seoTools = [
  {
    tool: "Google Search Console",
    icon: Search,
    cost: "Free",
    whatItDoes: "The only authoritative data source for what Google actually sees on your website. Shows keyword impressions and organic CTR (the percentage of searchers who click your listing when it appears) by page, indexation status, Core Web Vitals performance scores, manual action notifications, crawl errors, and the domains linking to your site according to Google's own index.",
    whyNecessary: "Every other SEO tool estimates from external data. Search Console is the primary source — Google's actual log of what it crawled, indexed, and ranked. An SEO expert who does not have Search Console access for your site cannot measure organic CTR accurately, cannot see indexation problems, and cannot verify whether their work is producing results.",
    pakistanContext: "Most Pakistani businesses have Search Console set up but have never reviewed the data seriously. The first session reviewing Search Console together typically reveals indexation issues, manual actions, or keyword opportunities that have been sitting unnoticed for months.",
  },
  {
    tool: "Ahrefs",
    icon: Link2,
    cost: "PKR 27,000–45,000/month",
    whatItDoes: "The primary tool for link equity analysis, keyword research, competitor gap analysis, and domain authority tracking. Shows every website linking to your domain and their domain rating (DR) — the site-wide score measuring accumulated link equity. Also used to find topical authority gaps: which keywords your competitors rank for that you do not, revealing content cluster opportunities.",
    whyNecessary: "Link equity — the ranking authority that flows from external sites to yours through backlinks — is one of Google's strongest ranking signals. Without Ahrefs, an expert cannot measure your current link profile, identify which competitor links to target, track domain authority growth, or spot toxic links that may be suppressing rankings.",
    pakistanContext: "The tool cost alone (PKR 27,000+/month) makes claims of full-service SEO at PKR 15,000/month total mathematically impossible — there is no budget left after tools for any actual execution time.",
  },
  {
    tool: "Screaming Frog",
    icon: Wrench,
    cost: "PKR 22,000/year",
    whatItDoes: "A desktop crawler that replicates how Google's bot moves through your website. Identifies technical problems systematically: pages with broken internal links, missing or duplicate title tags and meta descriptions, missing schema markup, incorrect canonical tags, redirect chains, and crawl budget issues — where Google is spending its crawl allocation on low-value pages rather than your commercial pages.",
    whyNecessary: "Technical SEO problems are invisible to the naked eye but directly suppress rankings regardless of how good the content and links are. A page blocked by an accidental noindex tag cannot rank. A site with thousands of duplicate product pages wastes Google's crawl budget on pages that add no ranking value. Screaming Frog finds these problems systematically rather than by chance.",
    pakistanContext: "Pakistani e-commerce sites built on templated platforms frequently have mass-generated duplicate content issues that suppress category page rankings. Screaming Frog identifies these within a single crawl.",
  },
  {
    tool: "SEMrush",
    icon: BarChart3,
    cost: "PKR 35,000–55,000/month",
    whatItDoes: "Strong competitor intelligence and keyword cannibalization detection — identifying where multiple pages on your own site are competing for the same search intent and suppressing each other. Also used for topical authority mapping and tracking how a site's coverage of a topic cluster compares to competitors.",
    whyNecessary: "Keyword cannibalization — where two of your own pages target the same search intent and Google cannot decide which to rank — is one of the most common self-inflicted technical problems in Pakistani websites, particularly those where different teams or different agencies have published content over time without a unified keyword architecture.",
    pakistanContext: "Karachi businesses with histories of multiple SEO providers often have severe keyword cannibalization across years of content — each provider published independently without mapping what the previous one had built.",
  },
  {
    tool: "Surfer SEO",
    icon: Layers,
    cost: "PKR 15,000–30,000/month",
    whatItDoes: "Content depth and E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) scoring tool. Analyses top-ranking competitor pages for a target keyword and identifies the semantic depth — specific entities, topics, and subtopics — that those pages cover and that yours may be missing. Used for content briefs and for improving underperforming pages.",
    whyNecessary: "Google's E-E-A-T framework evaluates whether content demonstrates genuine expertise, not just keyword presence. A page that covers a topic shallowly ranks below one that covers all related entities and subtopics comprehensively. Surfer makes topical gaps measurable rather than subjective.",
    pakistanContext: "Particularly valuable for Pakistan's YMYL categories — healthcare, legal, financial — where E-E-A-T requirements are strictest and shallow content is systematically suppressed by Google's quality evaluations.",
  },
];

/* ─── Expert vs tool ─── */
const expertVsToolPoints = [
  { point: "Ahrefs shows you a list of competitors' backlinks. An expert decides which 3 of those 400 links are realistic outreach targets given your domain authority, your industry, and the publication's editorial standards — then writes the pitch and follows up until placement." },
  { point: "Screaming Frog shows you 847 pages with duplicate title tags. An expert identifies which 12 of those are on your commercial pages, writes the corrected tags, and implements them in the right priority order based on which pages drive the most revenue." },
  { point: "Search Console shows you that page X has a 2.3% organic CTR and is ranking at position 8 for a target keyword. An expert diagnoses whether the CTR is suppressed by a weak title tag, a mismatch between the page's content and the search intent, or a rich result feature capturing clicks that previously went to position 8." },
  { point: "SEMrush shows you that your site has keyword cannibalization on 14 page pairs. An expert evaluates which page in each pair should be the primary target, which should be consolidated or redirected, and how to restructure the internal linking to resolve the cannibalization without losing the ranking equity built on both pages." },
];

/* ─── Karachi-specific context ─── */
const karachiContext = [
  {
    factor: "Bilingual keyword architecture",
    detail: "A Karachi SEO expert builds three keyword layers that a global expert does not: English for commercial, professional, and export queries; Urdu script for local-language consumer searches; and Roman Urdu for the dominant mobile search pattern among Karachi's under-35 demographic. These layers have different search volumes, different organic CTR patterns, and different topical authority requirements. A strategy that ignores Urdu captures at best 30 to 60% of total local search demand for most consumer-facing businesses. Building internal link architecture that connects the three language layers without creating keyword cannibalization is a specific technical competence requirement for Karachi SEO.",
  },
  {
    factor: "First-mover topical authority advantage",
    detail: "Most Karachi industries have very few competitors actively investing in structured topical authority building. A business that builds a complete topical cluster — pillar page plus 8 to 12 supporting articles — in a local Karachi category can establish dominant search authority in 6 to 9 months rather than the 18 to 24 months required in competitive Western markets. This first-mover window exists specifically because the competition has not yet made the same investment. A Karachi SEO expert who understands this builds clusters strategically rather than producing scattered content.",
  },
  {
    factor: "Pakistani hosting speed and Core Web Vitals",
    detail: "Core Web Vitals — Google's metrics measuring page loading speed (Largest Contentful Paint), interactivity (Interaction to Next Paint), and visual stability (Cumulative Layout Shift) — are a direct ranking signal. Pakistani shared hosting commonly produces server response times of 2 to 4 seconds, systematically failing the LCP threshold of 2.5 seconds. A Karachi SEO expert addresses this in month 1 through caching, CDN implementation, or hosting upgrade — because no amount of content or link equity improvement compensates for a persistent Core Web Vitals failure.",
  },
  {
    factor: "The .pk link equity ecosystem",
    detail: "Building domain authority through link equity requires acquiring links from high-DR publications. Pakistan has fewer high domain authority publications than Western markets — the universe of DR 50+ Pakistani publications is significantly smaller than the equivalent in the US or UK. A Karachi SEO expert knows which Pakistani publications are genuinely authoritative (ProPakistani, TechJuice, Dawn.com, The News, ARY Digital) and has the relationships to place there. They also understand that international link equity — links from global publications — is fully valid and often more attainable than assumed for Pakistani businesses with strong product or export stories.",
  },
  {
    factor: "Karachi seasonal search demand patterns",
    detail: "Karachi's search demand has pronounced seasonal patterns that affect content timing strategy. Eid ul-Fitr and Eid ul-Adha produce the largest e-commerce demand spikes. Ramazan produces significant shifts in food, lifestyle, and charity-related searches. The August back-to-school period drives educational and stationery demand. Winter and summer seasonal transitions produce predictable apparel and home goods patterns. A Karachi SEO expert builds content calendars around these patterns, publishing topical cluster content 6 to 8 weeks before peak demand so it has time to rank before the search volume arrives.",
  },
];

/* ─── Expertise curve ─── */
const expertiseCurve = [
  {
    period: "Year 1",
    level: "Practitioner",
    description: "Learns the vocabulary and mechanics — how Google indexes pages, what keyword research involves, how to run a basic technical audit, how to set up and read Search Console. Can implement SEO checklists correctly but cannot yet diagnose unusual ranking problems or adapt when standard approaches fail in a specific competitive context.",
  },
  {
    period: "Years 2–3",
    level: "Developing Expert",
    description: "Builds judgment from real campaign data — understanding why the same topical authority strategy works in one industry and produces minimal results in another. Begins recognising patterns in ranking drops, algorithm update responses, and competitive behaviour. Develops a systematic diagnosis process rather than applying tactics by trial and error.",
  },
  {
    period: "Years 4–5",
    level: "Genuine Expert",
    description: "Has breadth across industries, competition levels, and market types. Can diagnose ranking problems that have no obvious cause, build topical authority strategies for markets with no established playbook, and accurately predict campaign timelines based on pattern recognition from hundreds of previous outcomes. E-E-A-T signal building is intuitive rather than mechanical.",
  },
  {
    period: "10+ Years",
    level: "Senior Specialist",
    description: "Has navigated multiple major algorithm shifts, built campaigns in highly competitive national and international markets, and developed methodology refined by sustained results across diverse conditions. In Pakistan's market, this level of experience is rare — which is why a verifiable track record showing Google Search Console data across campaigns matters more than any certification.",
  },
];

/* ─── Cannot do list ─── */
const cannotDo = [
  { item: "Guarantee specific Google rankings", reason: "Google's algorithm weighs hundreds of signals, many outside any practitioner's control. A provider who guarantees positions is either planning manipulative tactics that produce short-term spikes and long-term penalties, or making a commitment they have no mechanism to honour. Legitimate SEO guarantees the work — specific deliverables, verified link equity, measurable organic CTR improvements — not the specific position Google assigns." },
  { item: "Produce meaningful results in 30 days", reason: "The three SEO tracks — technical, content, links — move at different speeds, and none produce competitive keyword rankings in 30 days through legitimate methods. Technical fixes can show within weeks. Content and link equity build over months. A provider claiming 30-day results is reporting impressions growth (not positions) or using manipulative tactics." },
  { item: "Write your content without a writer", reason: "SEO strategy defines what to write, who to write it for, and what topical depth is required. The actual writing requires a writer. Most SEO engagements either include content production at additional cost or expect the client to provide a writer who follows the expert's briefs. An SEO expert who also writes all content personally is capped at 3 to 5 pieces per month before quality suffers." },
  { item: "Implement deep technical fixes without a developer", reason: "An SEO expert diagnoses and specifies: 'This page has a missing canonical tag, this JavaScript rendering is blocking Google from reading the navigation, this Core Web Vitals failure is caused by an unoptimised hero image.' Implementing these changes requires developer access. Budget for developer time alongside the SEO fee for any site with significant technical issues." },
  { item: "Run Google Ads and social media at the same quality depth", reason: "Paid search, social media management, and SEO are each full disciplines with distinct tools, methodologies, and ongoing learning requirements. A provider claiming senior competence across all three simultaneously is almost certainly mediocre at all three. For businesses needing SEO and paid ads, the better model is two specialists who coordinate rather than one generalist who covers both poorly." },
];

/* ─── 5 observable signals of genuine expertise ─── */
const expertSignals = [
  {
    signal: "They open Google Search Console first — not Ahrefs",
    why: "Ahrefs provides estimates. Search Console provides actuals — the organic CTR your pages are earning, the exact queries they are appearing for, and the indexation status that determines whether any other work is even visible to Google. An expert who leads with third-party tool data is working from estimates when they could work from facts. This is an observable behaviour in the first meeting that costs nothing to evaluate.",
  },
  {
    signal: "They talk about search intent before they talk about keyword volume",
    why: "Search intent — what a user is trying to accomplish when they type a query — determines whether a ranked page produces business outcomes. High-volume keywords with informational intent on a transactional page produce traffic that does not convert. An expert who leads with search volume without classifying intent is optimising for vanity metrics rather than revenue. Ask them to explain the intent behind your most important keywords.",
  },
  {
    signal: "They diagnose your specific site before presenting any strategy",
    why: "A generic strategy proposal presented before the expert has reviewed your site's technical health, existing content, current keyword positions, and link profile is not a strategy — it is a template. The diagnosis is what makes the strategy specific. An expert who cannot name one specific problem visible on your site in the first meeting has not looked at it yet.",
  },
  {
    signal: "Their case studies show domain-visible Google Search Console data",
    why: "Ahrefs traffic estimates can be fabricated or misrepresented. GSC screenshots with the domain URL visible in the browser bar and the full date range shown cannot — or at least, fabricating them requires enough skill that it is immediately obvious when challenged with follow-up questions about the campaign. The specific domain, the specific keywords, the specific organic CTR improvements — all of these are verifiable. Insist on this standard.",
  },
  {
    signal: "They are honest about what they cannot do — unprompted",
    why: "Genuine expertise produces confidence and intellectual honesty simultaneously. An expert who knows they can build strong topical authority and link equity for your site does not need to overclaim on timelines, guarantees, or adjacent disciplines. Unprompted honesty about limitations — 'I cannot guarantee position 1,' 'this will take 6 months not 3,' 'you will need a developer for this' — is the clearest possible signal that the person understands the work well enough to be accurate about its boundaries.",
  },
];

/* ─── BlogWrapper data ─── */
const blogTldr = "An SEO expert improves your website's position on Google without paid ads by working across three areas simultaneously: technical SEO (fixing what prevents Google from reading your site), content SEO (building topical authority on your subject), and link building (acquiring link equity from credible sites). Genuine expertise takes 3 to 5 years of real campaign management to develop — certifications can be earned in days, judgment cannot. A real expert opens Search Console first, diagnoses before proposing, and is honest about what they cannot do.";
const blogTakeaways = [
  "An SEO expert works across three disciplines simultaneously — technical, content, and links — weakness in any one limits the other two.",
  "Google Search Console is the only authoritative data source — a real expert uses it before any third-party tool.",
  "Professional tool subscriptions (Ahrefs, Screaming Frog) cost PKR 27,000–55,000/month alone — making full-service SEO below PKR 20,000/month economically impossible.",
  "A Karachi SEO expert needs bilingual competence (English, Urdu, Roman Urdu) — an English-only strategy misses 30–60% of local search demand.",
  "Genuine expertise is built from 3 to 5 years of real campaigns — five observable signals reveal it without technical knowledge to evaluate.",
];
const blogToc = [
  { id: "definition", label: "What does an SEO expert actually do?" },
  { id: "titles", label: "SEO expert vs specialist vs consultant vs manager" },
  { id: "monthly-work", label: "What does an SEO expert do each month?" },
  { id: "tools", label: "What tools does a genuine expert use?" },
  { id: "expert-vs-tool", label: "Why an expert is different from a tool" },
  { id: "karachi", label: "What is different about Karachi SEO?" },
  { id: "expertise-curve", label: "How expertise is built — year 1 to 10" },
  { id: "cannot-do", label: "What an SEO expert cannot do" },
  { id: "signals", label: "How to recognise genuine expertise" },
  { id: "faq", label: "Frequently asked questions" },
];
const blogRelated = [
  { title: "10 Red Flags of a Fake SEO Expert in Pakistan", href: "/blog/seo-red-flags-pakistan", category: "Hiring Guide", readTime: "15 min" },
  { title: "How to Evaluate an SEO Proposal in Pakistan", href: "/blog/how-to-evaluate-seo-proposals", category: "Proposals", readTime: "11 min" },
  { title: "The Real ROI of Hiring an SEO Expert in Pakistan", href: "/blog/roi-of-hiring-seo-expert", category: "ROI", readTime: "12 min" },
];

const BlogWhatIsSeoExpert = () => (
  <Layout>
    <SeoHead
      title="What is an SEO Expert? Role, Tools, Skills and What They Actually Do"
      description="Complete guide to what an SEO expert is — plain-language definition, title distinctions, monthly work, tools and why each matters, what a Karachi expert does differently, expertise curve from year 1 to 10, and how to recognise genuine expertise."
      canonical="https://seoexpertinkarachi.com/blog/what-is-an-seo-expert"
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
            SEO Fundamentals · Pakistan
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
            What is an SEO Expert? Role, Tools, Skills and What They Actually Do
          </h1>
          <p className="text-lg text-body mb-5">
            The quick version: an SEO expert improves your website's position on Google without paying for ads. The useful version is everything this guide covers — what the work actually involves month by month, what tools the expert uses and why each is necessary, what they do differently when working in Karachi versus other markets, how genuine expertise is built over time, what they cannot do despite what many will claim, and the five observable signals that distinguish a real expert from someone who learned the vocabulary last month.
          </p>
          <p className="text-base text-body mb-6">
            This post does not repeat the definition on the <Link to="/" className="text-primary hover:underline">homepage</Link>. It goes into the depth that a definition paragraph cannot — the specific tools and what each reveals, the bilingual requirements specific to Karachi, the expertise curve that separates a year-1 practitioner from a year-10 specialist, and the observable behaviours that reveal expertise before you commit to a retainer.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-subtle">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> Naveed Ganatra</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> March 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 14 min read</span>
          </div>
        </div>
      </section>

      <BlogWrapper
        category="What"
        readTime="15 min"
        date="March 2026"
        tldr={blogTldr}
        keyTakeaways={blogTakeaways}
        tocSections={blogToc}
        relatedPosts={blogRelated}
      >

      {/* ── 1. Plain-language definition ── */}
      <section id="definition" className="section-padding" aria-label="What does an SEO expert do in plain language">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Does an SEO Expert Actually Do — in Plain Language?
          </h2>
          <p className="text-body mb-4">
            When someone searches "dentist DHA Karachi" on Google, a list of websites appears in a specific order. That order is not random — Google ranks them based on hundreds of signals about which site is most useful, most credible, and most precisely matched to what the searcher wants to accomplish. An SEO expert's job is to make your site send stronger versions of those signals than your competitors are sending.
          </p>
          <p className="text-body mb-4">
            Those signals come from three areas working together. The first is technical health: whether Google can crawl your site without errors, how fast it loads, whether it works well on mobile, and whether Core Web Vitals — Google's metrics for page speed, interactivity, and visual stability — meet the thresholds required to compete. The second is content depth: whether your pages cover topics completely enough for Google to recognise your site as having genuine topical authority — the comprehensive expertise on a subject that earns dominant ranking positions. The third is external authority: whether other credible sites link to yours, passing link equity — the ranking authority that flows through backlinks — that Google uses as a proxy for real-world trust and relevance.
          </p>
          <p className="text-body mb-4">
            Organic CTR — the percentage of searchers who click your listing when it appears — is the downstream measure of how well all three signals are working. A site that ranks well for the right search intent earns high CTR. A site that ranks for the wrong intent, or ranks well but has a weak title tag, earns impressions that convert to few clicks.
          </p>
          <p className="text-body mb-6">
            An SEO expert works across all three areas simultaneously because weakness in any one limits the other two. Excellent content on a technically broken site does not rank. Technical perfection with no topical depth has nothing worth ranking. Strong content and technical health with no link equity cannot compete against established sites that have accumulated years of authority.
          </p>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
            <p className="text-sm text-body">
              <strong className="text-heading">How SEO differs from paid advertising:</strong> Google Ads buys visibility for as long as the budget runs. SEO earns positions that continue delivering organic CTR after the work is done — each month's campaign builds on the previous month's foundation rather than starting from zero. The cost-per-acquisition from organic search falls over time as positions strengthen and traffic compounds. This is why businesses that invest consistently in SEO for 2 to 3 years build a competitive moat that new entrants cannot close quickly.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. Title distinctions ── */}
      <section id="titles" className="section-padding surface-sunken" aria-label="SEO job titles explained">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Are the Different SEO Job Titles — and What Does Each Actually Cover?
          </h2>
          <p className="text-body mb-6">
            In Pakistan's market these four titles are used interchangeably, which creates real confusion when hiring. They describe meaningfully different scopes of work, different levels of accountability, and different cost structures.
          </p>
          <div className="space-y-4">
            {titleDistinctions.map(t => (
              <div key={t.title} className="metric-card">
                <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                  <h3 className="font-bold text-heading text-sm">{t.title}</h3>
                  <span className="text-xs text-subtle bg-muted px-2 py-0.5 rounded shrink-0">{t.typical}</span>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">What they cover</p>
                    <p className="text-xs text-body leading-relaxed">{t.scope}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Best for</p>
                    <p className="text-xs text-body leading-relaxed">{t.bestFor}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Pakistan context</p>
                    <p className="text-xs text-body leading-relaxed">{t.pakistan}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-body mt-5">
            Most Karachi SMBs need an <strong className="text-heading">SEO expert</strong> — one person accountable for all three disciplines. If you have an in-house team that can execute and need strategic direction only, an <Link to="/seo-consulting" className="text-primary hover:underline">SEO consultant</Link> is the more cost-effective model.
          </p>
        </div>
      </section>

      {/* ── 3. Monthly work breakdown ── */}
      <section id="karachi" id="monthly-work" className="section-padding" aria-label="What an SEO expert does each month">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Does an SEO Expert Do in a Real Working Month?
          </h2>
          <p className="text-body mb-6">
            Most descriptions of SEO work stay at the level of abstractions — "building topical authority," "optimising for search intent." Here is what that work actually looks like week by week, including what the expert is monitoring, what they are executing, and why each week's work connects to the next.
          </p>
          <div className="space-y-4">
            {monthlyReality.map(week => (
              <div key={week.week} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b surface-sunken">
                  <p className="font-semibold text-heading text-sm">{week.week}</p>
                </div>
                <div className="p-5">
                  <ul className="space-y-2 mb-4">
                    {week.tasks.map(task => (
                      <li key={task} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-body">{task}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg border-l-4 border-primary/30 bg-primary/3 pl-4 pr-3 py-2">
                    <p className="text-xs text-body leading-relaxed">{week.context}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-sm text-body">
              <strong className="text-heading">The economics of this work:</strong> This represents 20 to 40 hours of active execution per month for a well-run campaign. At PKR 8,000 to 15,000/month total — before tool costs are subtracted — there is no time budget for any of this work. The tool subscriptions alone (Search Console is free; Ahrefs is not) consume a significant portion of any low-cost SEO fee. What gets produced at that price point is automated reports and template content, not the week-by-week execution above.
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. Tools section ── */}
      <section id="tools" className="section-padding surface-sunken" aria-label="What SEO tools does an expert use">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Tools Does a Genuine SEO Expert Use — and Why Is Each One Necessary?
          </h2>
          <p className="text-body mb-6">
            SEO tools are instruments for gathering data that would take thousands of hours to collect manually. Each tool measures a specific type of signal that Google evaluates. Understanding what each tool does — and what it cannot do — helps you evaluate whether a provider is actually using professional-grade tooling or relying on free resources that produce a fraction of the insight.
          </p>
          <div className="space-y-5">
            {seoTools.map(tool => (
              <div key={tool.tool} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <tool.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="font-semibold text-heading text-sm">{tool.tool}</h3>
                  </div>
                  <span className="text-xs bg-muted text-subtle px-2 py-0.5 rounded shrink-0">{tool.cost}</span>
                </div>
                <div className="p-5 space-y-3">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">What it does</p>
                      <p className="text-sm text-body leading-relaxed">{tool.whatItDoes}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-1">Why it's necessary</p>
                      <p className="text-sm text-body leading-relaxed">{tool.whyNecessary}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border-l-4 border-primary/30 bg-primary/3 pl-4 pr-3 py-2">
                    <p className="text-xs font-bold text-primary mb-0.5">Pakistan context</p>
                    <p className="text-xs text-body leading-relaxed">{tool.pakistanContext}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Expert vs tool ── */}
      <section id="expert-vs-tool" className="section-padding" aria-label="Why an SEO expert is different from an SEO tool">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            Why Is an SEO Expert Different From Buying an SEO Tool?
          </h2>
          <p className="text-body mb-4">
            A common question in Pakistan's market: "Can I just buy Ahrefs and do it myself?" The honest answer is that Ahrefs — and every other SEO tool — presents data. An expert makes decisions with that data, executes changes on a real website, and takes accountability for outcomes. The gap between data and outcomes is where expertise lives.
          </p>
          <p className="text-body mb-6">
            Here is what that gap looks like in practice, with four specific examples of what tools show versus what an expert does with what the tools show:
          </p>
          <div className="space-y-3">
            {expertVsToolPoints.map((ep, i) => (
              <div key={ep.point} className="metric-card flex items-start gap-3">
                <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                <p className="text-sm text-body leading-relaxed">{ep.point}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-sm text-body">
              <strong className="text-heading">The stethoscope analogy:</strong> Buying Ahrefs and expecting SEO results is like buying a stethoscope and expecting medical diagnosis. The instrument is necessary but not sufficient. The value is in the trained judgment applied to what the instrument reveals — and that judgment is built from years of campaign management across diverse competitive conditions, not from reading the tool's documentation.
            </p>
          </div>
        </div>
      </section>

      {/* ── 6. Karachi-specific context ── */}
      <section className="section-padding surface-sunken" aria-label="What an SEO expert does differently in Karachi Pakistan">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Does an SEO Expert Do Differently When Working in Karachi?
          </h2>
          <p className="text-body mb-6">
            Most SEO guides are written for US or UK markets. Five factors specific to Karachi change how an SEO expert approaches their work here — and a genuine Karachi SEO expert has built competence in all five.
          </p>
          <div className="space-y-4">
            {karachiContext.map((kc, i) => (
              <div key={kc.factor} className="metric-card">
                <h3 className="font-semibold text-heading text-sm mb-2">{i + 1}. {kc.factor}</h3>
                <p className="text-sm text-body leading-relaxed">{kc.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Expertise curve ── */}
      <section id="expertise-curve" className="section-padding" aria-label="How SEO expertise is built over time">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            How Is SEO Expertise Built — What Does 1 Year Look Like vs 10?
          </h2>
          <p className="text-body mb-6">
            SEO expertise cannot be acquired from certifications, courses, or reading alone — it is built from managing real campaigns, observing how Google responds to specific changes, diagnosing problems without obvious answers, and developing the pattern recognition that comes from hundreds of outcomes across diverse industries and competitive conditions. Here is what each stage genuinely produces.
          </p>
          <div className="space-y-4">
            {expertiseCurve.map(stage => (
              <div key={stage.period} className="flex items-start gap-4 metric-card">
                <div className="shrink-0 text-center min-w-[72px]">
                  <p className="text-xs font-mono font-bold text-primary">{stage.period}</p>
                  <p className="text-xs text-subtle mt-0.5">{stage.level}</p>
                </div>
                <div className="w-px bg-border self-stretch mx-1 shrink-0" />
                <p className="text-sm text-body leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-body mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
            Naveed Ganatra has been practising SEO professionally since 2014 — over 10 years of active campaign management across Pakistan, USA, UAE, and UK markets. The credentials that matter most are verifiable campaign results: Google Search Console data from logistics, healthcare, dental, e-commerce, and B2B export campaigns is available on request. <Link to="/google-certified-seo-expert-pakistan" className="text-primary hover:underline">See what the credentials actually prove →</Link>
          </p>
        </div>
      </section>

      {/* ── 8. Cannot do ── */}
      <section id="cannot-do" className="section-padding surface-sunken" aria-label="What an SEO expert cannot do">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            What Can an SEO Expert Not Do — The Honest Scope Limitations?
          </h2>
          <p className="text-body mb-6">
            Genuine expertise produces honesty about limitations. A provider who claims to guarantee results, deliver them in 30 days, and simultaneously manage your SEO, paid ads, and social media at senior quality is overstating their capability. Here are the honest boundaries.
          </p>
          <div className="space-y-3">
            {cannotDo.map(item => (
              <div key={item.item} className="flex items-start gap-3 metric-card">
                <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">{item.item}</p>
                  <p className="text-sm text-body leading-relaxed">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Observable signals ── */}
      <section id="signals" className="section-padding" aria-label="How to recognise a genuine SEO expert">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl font-bold text-heading mb-4">
            How Do You Recognise a Genuine SEO Expert vs Someone Faking It?
          </h2>
          <p className="text-body mb-6">
            The <Link to="/blog/seo-red-flags-pakistan" className="text-primary hover:underline">red flags guide</Link> covers what to watch for in a bad provider. This is the positive version — five observable behaviours that reveal genuine SEO expertise without requiring technical knowledge to evaluate. These can be assessed in the first meeting or phone call.
          </p>
          <div className="space-y-4">
            {expertSignals.map((es, i) => (
              <div key={es.signal} className="metric-card">
                <div className="flex items-start gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                  <h3 className="font-semibold text-heading text-sm leading-snug">{es.signal}</h3>
                </div>
                <p className="text-sm text-body leading-relaxed pl-9">{es.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. FAQ ── */}
      <section id="faq" className="section-padding surface-sunken" aria-label="FAQ what is an SEO expert">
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

      {/* ── 11. CTA ── */}
      <section className="section-padding" aria-label="Next steps after reading">
        <div className="section-container max-w-3xl">
          <div className="metric-card border-primary/20 bg-primary/5 mb-6">
            <h2 className="font-bold text-heading text-base mb-2">Ready to Work With a Genuine SEO Expert in Karachi?</h2>
            <p className="text-sm text-body mb-4">
              The <Link to="/how-to-hire-seo-expert-karachi" className="text-primary font-semibold hover:underline">hiring guide</Link> gives you the due diligence framework — 10 interview questions, a proposal scoring framework, and a contract checklist. The <Link to="/seo-expert-cost-karachi" className="text-primary font-semibold hover:underline">cost guide</Link> explains what each budget level buys in Pakistan. Or start directly with a free consultation with <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link>.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/how-to-hire-seo-expert-karachi" className="btn-ghost text-sm">Full Hiring Guide →</Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — 10+ years, verifiable results" },
              { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "PKR pricing tiers and ROI framework" },
              { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "10 questions, scoring, contract checklist" },
              { label: "10 Red Flags to Avoid", href: "/blog/seo-red-flags-pakistan", sub: "Identify fake providers before you pay" },
              { label: "SEO Consulting", href: "/seo-consulting", sub: "Strategy without full execution" },
              { label: "Credentials Explained", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually prove" },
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

      <CtaBanner heading="Work With a Genuine SEO Expert in Karachi — Not Someone Who Read a Guide Last Week" />
    </main>
  </Layout>
);

export default BlogWhatIsSeoExpert;
