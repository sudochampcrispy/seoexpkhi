import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, XCircle, Info, FileText,
  Users, Lightbulb, Target, BarChart3, Clock,
  BookOpen, Search, Layers, AlertTriangle, Star,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Consultant Karachi", url: "https://seoexpertinkarachi.com/seo-consulting" },
]);

const webPage = buildWebPage({
  name: "SEO Consultant Karachi — NG Digital Advisory & Strategy",
  description: "What an SEO consultant in Karachi actually does, who needs consulting vs full-service, five Karachi-specific consulting scenarios, what each engagement type delivers, and how to get maximum value from a consulting engagement.",
  url: "https://seoexpertinkarachi.com/seo-consulting",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Consulting Services Karachi",
  description: "NG Digital provides SEO consulting in Karachi — strategy development, technical audits, in-house team training, fractional consulting, and second-opinion reviews for businesses with in-house teams or underperforming agencies.",
  provider: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  areaServed: [
    { "@type": "City", name: "Karachi" },
    { "@type": "Country", name: "Pakistan" },
  ],
  serviceType: "SEO Consulting",
  offers: {
    "@type": "Offer",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "PKR",
      price: "25000",
      description: "Project-based consulting from PKR 25,000. Retainers from PKR 40,000/month.",
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an SEO consultant in Karachi and how are they different from an SEO expert or agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An SEO consultant in Karachi provides strategic direction and expert analysis — they tell you what needs to be done, why, and in what order of priority. They do not manage the day-to-day execution. An SEO expert or agency manages both strategy and execution simultaneously. The distinction matters because it changes who the service is for: consulting is appropriate when you have an in-house team or existing agency that can execute, but lacks the senior strategic direction to prioritise correctly. Full-service SEO is appropriate when you need both strategy and execution managed externally. Many Karachi businesses that have hired an agency are actually paying for execution they do not need — what they need is strategic direction their team can act on.",
      },
    },
    {
      "@type": "Question",
      name: "What does a Karachi SEO consultant actually deliver?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Karachi SEO consultant delivers documented strategic outputs — not ongoing execution. Depending on engagement type: a project engagement delivers a technical audit (100+ checkpoint findings with prioritised fix list and expected impact per fix), a keyword strategy document (intent-mapped clusters with page assignments), a content architecture plan (pillar and cluster structure with briefs for your team to execute), and/or an in-house training programme. A retainer engagement delivers monthly strategy reviews, competitive monitoring, algorithm update assessments, content quality reviews of what your team produces, and advisory access for time-sensitive decisions. The consultant's output is documentation and decisions; your team's output is execution.",
      },
    },
    {
      "@type": "Question",
      name: "What is fractional SEO consulting and when is it the right model for Karachi businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fractional SEO consulting is an arrangement where a senior SEO expert acts as your de facto head of SEO without being a full-time employee — typically 4 to 8 hours per month of senior strategic input at a fraction of the cost of a full-time senior hire. It is the right model for Karachi businesses that: have an in-house marketing team capable of execution but no senior SEO expertise internally, are large enough to have dedicated marketing resources but not large enough to justify a PKR 150,000+/month SEO head salary, or are growing businesses that need senior SEO thinking applied to monthly decisions without a full retainer commitment. This model is increasingly common among Karachi's mid-size e-commerce companies, healthcare groups, and professional services firms.",
      },
    },
    {
      "@type": "Question",
      name: "When does a Karachi business need a second-opinion SEO review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A second-opinion SEO review is needed when: your current agency has been running for 6+ months with no measurable keyword position improvements on any target term; your monthly reports show activity (links built, articles written) but organic traffic and Search Console data show no improvement; you have received an audit that recommends a long list of changes but cannot determine which ones actually matter; or you suspect your agency is using tactics that could trigger a Google penalty. A second-opinion review takes an independent expert through your Search Console data, your existing strategy documents, your agency's link profile, and your content — and produces a written assessment of what is working, what is not, and what the honest priority order should be.",
      },
    },
    {
      "@type": "Question",
      name: "How much does SEO consulting cost in Karachi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO consulting in Karachi is priced differently from full-service SEO because it delivers documentation and direction rather than execution. Project engagements (one-time audits, strategy documents, training programmes) range from PKR 25,000 for a focused technical audit to PKR 80,000 for a comprehensive strategy engagement covering technical, content, and keyword architecture. Monthly retainers for ongoing advisory range from PKR 40,000 to PKR 80,000 depending on depth of involvement. Fractional consulting (acting as a part-time head of SEO for your team) starts from PKR 50,000/month. These fees are typically 40–60% lower than full-service SEO retainers at equivalent seniority, because they exclude the execution hours that full-service requires.",
      },
    },
  ],
};

/* ─── Who needs consulting vs full service ─── */
const whoNeedsConsulting = [
  {
    profile: "E-commerce company with an in-house marketing team",
    description: "You have a content writer, a social media manager, and possibly a developer — but no one with deep SEO expertise. Your team can execute if someone tells them what to prioritise, what to write, how to structure the site, and how to build links. Consulting gives your existing team the expert direction that converts their effort into search visibility.",
    needsConsulting: true,
    example: "A Karachi fashion e-commerce brand with 3 in-house team members who publish content regularly but have no keyword strategy, no internal linking architecture, and no understanding of which technical issues matter most.",
  },
  {
    profile: "Business with an underperforming SEO agency",
    description: "You are paying an agency PKR 60,000/month but have not seen meaningful keyword position changes in 5 months. You need an independent expert to review what your agency is actually doing, whether the strategy makes sense, and whether the links being built are legitimate — without replacing the agency immediately.",
    needsConsulting: true,
    example: "A Karachi healthcare group paying for agency SEO with no improvement in specialist search queries — a consultant second-opinion review reveals the agency is building directory links and not targeting the right intent keywords.",
  },
  {
    profile: "Startup that needs the right foundation before they can afford full service",
    description: "You cannot yet justify PKR 60,000/month for full-service SEO, but you want to build your site structure, keyword targets, and content plan correctly from the start so you do not waste the next 12 months on the wrong foundation. A one-time consulting engagement delivers the strategy your team can execute as they grow.",
    needsConsulting: true,
    example: "A Karachi B2B software startup with 2 co-founders publishing blog posts with no keyword research, no internal linking, and no understanding of their competitors' topical authority clusters.",
  },
  {
    profile: "Large corporate with a content team but no SEO alignment",
    description: "Your marketing team produces regular content — blogs, case studies, whitepapers — but none of it is aligned to search intent, targeted at the right keyword clusters, or structured for topical authority. You need the content team trained and a content architecture built that captures demand.",
    needsConsulting: true,
    example: "A Karachi financial services firm with a 5-person content team whose articles get minimal organic traffic because they write for brand awareness rather than search intent.",
  },
  {
    profile: "Business with no internal team and no existing SEO investment",
    description: "You need both strategy and execution managed externally. A consultant who gives you strategy documents has not solved your problem — you still need someone to implement them.",
    needsConsulting: false,
    better: "Full-service SEO",
    link: "/",
    example: "A Karachi restaurant with no marketing team, no content production capability, and no technical person to implement SEO fixes — consulting deliverables will sit unused.",
  },
];

/* ─── Engagement types with real deliverables ─── */
const engagementTypes = [
  {
    type: "Technical SEO Audit",
    model: "Project — one time",
    timeline: "2–3 weeks delivery",
    price: "PKR 25,000 – 45,000",
    icon: Search,
    forWho: "Any business wanting to understand exactly what technical issues are holding back their search performance — before committing to ongoing SEO investment.",
    whatYouReceive: [
      "100+ checkpoint technical audit with every finding categorised by: severity (critical / high / medium / low), type (crawlability, Core Web Vitals, indexation, schema, mobile, security), and estimated impact on rankings if fixed",
      "Prioritised fix list — not alphabetical or random, but ordered by impact-to-effort ratio so your developer fixes the things that matter most first",
      "Competitor benchmark: how your technical health compares to the top 5 ranking competitors for your primary keywords",
      "A 45-minute walkthrough call explaining the findings and answering your team's implementation questions",
    ],
    whatYouDoWithIt: "Your developer implements the fixes in the recommended order. You can share the report with any developer — it specifies exactly what needs to be changed, not just what is wrong.",
    notIncluded: "Keyword research, content strategy, link building, or ongoing advisory.",
  },
  {
    type: "SEO Strategy Engagement",
    model: "Project — 3–5 weeks",
    timeline: "3–5 weeks delivery",
    price: "PKR 60,000 – 90,000",
    icon: Target,
    forWho: "Businesses with in-house teams ready to execute but lacking the SEO architecture to execute effectively — keyword targeting, content structure, internal linking, and competitive positioning.",
    whatYouReceive: [
      "Technical audit (as above) as the foundation",
      "Full keyword research and intent mapping — target keywords classified by intent type, organised into topic clusters, and assigned to specific existing or planned pages",
      "Topical authority gap analysis — which topic clusters your competitors own that you do not, and the content plan to close those gaps",
      "Content architecture document — pillar and cluster structure, internal linking map, content briefs for the first 6–8 pieces your team should produce",
      "6-month roadmap — what to do in what order, with expected milestones and realistic timeline projections by keyword category",
      "Two walkthrough sessions (strategy presentation + implementation Q&A)",
    ],
    whatYouDoWithIt: "Your team executes the content plan, implements the technical fixes, and follows the roadmap. Quarterly check-ins (at additional cost) assess progress and adjust priorities.",
    notIncluded: "Link building, content writing, ongoing execution monitoring.",
  },
  {
    type: "In-House Team SEO Training",
    model: "Project — 1–2 days",
    timeline: "Scheduled as a full-day or half-day workshop",
    price: "PKR 40,000 – 70,000",
    icon: BookOpen,
    forWho: "Marketing and content teams that produce content regularly but lack the SEO knowledge to make it rank — specifically Karachi companies where in-house content production capability exceeds SEO knowledge.",
    whatYouReceive: [
      "Pre-training audit of your team's current content — reviewing 10–15 recent pieces for intent alignment, heading structure, internal linking, schema implementation, and keyword targeting",
      "Custom training workshop — not a generic SEO 101 course, but a session built around your industry, your keyword targets, and the specific mistakes your team is currently making",
      "Content brief template your team uses for every piece going forward — ensuring search intent, heading structure, internal links, and schema are built in from the start",
      "On-page optimisation checklist — a process document your content team follows before publishing any piece",
      "30-day follow-up review of 3 pieces produced after training — confirming the learning is being applied correctly",
    ],
    whatYouDoWithIt: "Your team applies the framework to all future content. The brief template and checklist ensure institutional SEO knowledge stays within your organisation after the engagement ends.",
    notIncluded: "Content writing, technical SEO fixes, link building, or ongoing advisory.",
  },
  {
    type: "Monthly Advisory Retainer",
    model: "Ongoing retainer",
    timeline: "Month-to-month, 30-day notice",
    price: "PKR 40,000 – 70,000/month",
    icon: BarChart3,
    forWho: "Businesses with in-house execution teams that need ongoing senior SEO judgment applied to monthly decisions — content quality review, competitive monitoring, algorithm update response, and strategic prioritisation.",
    whatYouReceive: [
      "Monthly performance review — analysis of Search Console data, keyword position changes, and organic CTR movements with written commentary on what is working and what needs adjustment",
      "Content quality review — review of 3–4 pieces your team produced in the previous month, with specific feedback on intent alignment, depth, internal linking, and schema",
      "Algorithm update impact assessment — within 48 hours of any significant Google update, a written assessment of how your site is affected and recommended response",
      "Competitive monitoring — monthly check on competitor content and link activity, with alerts if a competitor makes a significant move in your keyword territory",
      "Priority WhatsApp advisory — same-day response to urgent SEO questions from your team",
    ],
    whatYouDoWithIt: "Your team executes the monthly priorities. The retainer provides the senior judgment; your team provides the execution capacity.",
    notIncluded: "Content writing, link building, or developer implementation of technical fixes.",
  },
  {
    type: "Fractional SEO Lead",
    model: "Ongoing — part-time head of SEO",
    timeline: "Month-to-month",
    price: "PKR 50,000 – 80,000/month",
    icon: Users,
    forWho: "Mid-size Karachi companies that need senior SEO leadership without a full-time hire — typically organisations with 5–20 person marketing teams that have grown to the point where SEO needs dedicated strategic ownership.",
    whatYouReceive: [
      "Everything in the monthly retainer",
      "Attend your team's weekly marketing meetings (remotely) to ensure SEO input is embedded in content decisions before they are made, not reviewed after",
      "SEO KPI ownership — takes accountability for organic traffic, keyword positions, and organic CTR targets alongside your team's KPIs",
      "Vendor management — if you use external tools, agencies for specific tasks, or freelancers, acts as the senior SEO voice reviewing their work quality",
      "Recruitment advisory — if you hire an in-house SEO executive, reviews CVs and interview questions to ensure you hire correctly",
    ],
    whatYouDoWithIt: "Your team reports to the fractional lead on SEO matters. Strategy and prioritisation decisions have a senior expert owner. Execution remains with your team.",
    notIncluded: "Full-time availability, content writing, or link building execution.",
  },
  {
    type: "Second-Opinion SEO Review",
    model: "Project — one time",
    timeline: "1–2 weeks",
    price: "PKR 30,000 – 50,000",
    icon: Lightbulb,
    forWho: "Businesses currently paying for SEO (agency or freelancer) who are not seeing results and want an independent expert assessment of whether the problem is the strategy, the execution, or the expectations.",
    whatYouReceive: [
      "Independent review of your current SEO provider's strategy — keyword targets, content approach, and link building — assessed against what the competition is actually doing",
      "Search Console audit — reviewing your actual traffic and position data against what your provider claims in their reports",
      "Backlink profile audit — checking the domain rating and relevance of links being built, and identifying any that pose a penalty risk",
      "Content quality assessment — reviewing the last 5–10 pieces produced for intent alignment, depth, and actual ranking performance",
      "Written verdict: is the current provider's strategy sound but needs time, is it flawed and needs correction, or is it manipulative and should be stopped immediately",
    ],
    whatYouDoWithIt: "Make an informed decision about your current provider — renegotiate with evidence, change strategy direction, or find a new provider with a clear picture of what needs to change.",
    notIncluded: "Ongoing advisory or execution going forward (though that can be discussed separately).",
  },
];

/* ─── Karachi-specific consulting scenarios ─── */
const karachiScenarios = [
  {
    scenario: "DHA e-commerce brand growing but invisible on search",
    context: "A Karachi lifestyle brand with strong social media following but near-zero organic traffic. Has a 2-person content team publishing weekly. No keyword strategy, no internal linking, no understanding of which product categories Google can see.",
    consulting: "Strategy engagement — keyword architecture for product categories and blog content, content brief template, internal linking map, technical quick wins.",
    outcome: "The content team continues producing at the same rate but now targets search intent rather than brand awareness. Organic traffic grows without adding budget.",
  },
  {
    scenario: "Healthcare group dissatisfied with their agency",
    context: "A Karachi private hospital group paying PKR 70,000/month to an agency for 8 months with no measurable improvement in specialist search queries — 'dermatologist Karachi,' 'orthopaedic surgeon DHA,' etc.",
    consulting: "Second-opinion review — independent audit of the agency's keyword strategy, link profile, and content against what is actually ranking for those specialist queries.",
    outcome: "Written assessment reveals the agency is targeting generic healthcare keywords rather than specialist-specific search intent. The group renegotiates with evidence and shifts agency strategy.",
  },
  {
    scenario: "Karachi startup pre-launch website SEO",
    context: "A B2B SaaS startup building their website before launch — 2 co-founders with no marketing team yet. They want to build the site structure, URL architecture, and content plan correctly from day one.",
    consulting: "Strategy engagement before launch — keyword clusters for the target market, site architecture recommendations, content roadmap for the first 6 months, and technical specifications for the developer building the site.",
    outcome: "The site launches with correct URL structure, targeted landing pages for primary keyword clusters, and a content plan the founders can execute themselves in the first 6 months.",
  },
  {
    scenario: "Gulberg corporate with a content team that does not rank",
    context: "A financial services firm with a 5-person content team producing bi-weekly articles that get almost no organic traffic. The content is well-written but targets brand awareness rather than search intent.",
    consulting: "In-house training workshop + content architecture. The workshop recalibrates how the content team approaches every piece. The architecture gives them the cluster structure to build topical authority.",
    outcome: "The same team, producing the same volume, shifts from 200 organic clicks/month to 2,000 clicks/month over 9 months as topical authority clusters develop.",
  },
  {
    scenario: "Mid-size retailer needing SEO leadership without a hire",
    context: "A Karachi retail chain with 15-person marketing team that has outgrown ad-hoc SEO but cannot justify PKR 200,000/month for a senior SEO head or a large agency.",
    consulting: "Fractional SEO lead — Naveed attends weekly marketing meetings, sets SEO KPIs, reviews content before publication, and owns the organic traffic targets alongside the marketing director.",
    outcome: "Senior SEO judgment embedded in every marketing decision for a fraction of full-time hire cost.",
  },
];

/* ─── How to get value from consulting ─── */
const gettingValue = [
  {
    step: "01",
    title: "Brief the consultant on your business, not just your website",
    detail: "An SEO consultant who only looks at your website misses half the picture. Before the engagement, prepare: your business objectives for the next 12 months, the 3–5 categories of customers you most want to reach, the competitors you lose business to most often, and any content or SEO work already done. The strategy that emerges is built around your business reality, not a generic website audit.",
  },
  {
    step: "02",
    title: "Assign an internal owner for every deliverable",
    detail: "A consultant's strategy document has exactly zero value if no one implements it. Before the engagement ends, assign specific internal owners to each recommendation category: a developer for technical fixes, a content lead for the content architecture, a marketing manager for the competitive monitoring. Without named owners, deliverables stay in a folder.",
  },
  {
    step: "03",
    title: "Schedule implementation review 60 days after delivery",
    detail: "The most common reason consulting engagements fail to produce results is not bad strategy — it is strategy that gets implemented in the wrong order or with quality gaps. Schedule a 60-day check-in (at modest additional cost) to review what has been implemented, catch any execution errors before they compound, and adjust priorities based on what you have learned from the implementation.",
  },
  {
    step: "04",
    title: "Ask the consultant to specify expected outcomes, not just actions",
    detail: "Every recommendation in a consulting strategy document should come with an expected outcome: 'fixing the canonical tag on these 15 pages should result in them being indexed within 30–60 days,' 'publishing the 6 topic cluster articles should result in positions 3–10 for the long-tail variants within 90 days.' Outcomes without timelines and without specifics are not accountable recommendations.",
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

/* ─── Article schema ─── */
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Consulting Services Karachi — NG Digital",
  description: "SEO consulting in Karachi — strategy development, technical audits, in-house team training, fractional consulting, and second-opinion reviews.",
  provider: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  areaServed: { "@type": "City", name: "Karachi" },
  url: "https://seoexpertinkarachi.com/seo-consulting",
};

/* ─── PAGE ─── */
const SeoConsulting = () => (
  <Layout>
    <SeoHead
      title="SEO Consultant Karachi — NG Digital Strategy, Audits & Advisory"
      description="What an SEO consultant in Karachi delivers vs an agency, who actually needs consulting vs full service, five Karachi-specific consulting scenarios, and what each engagement type produces — with real deliverable specifics."
      canonical="https://seoexpertinkarachi.com/seo-consulting"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={serviceSchema} />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="SEO consultant Karachi">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-4">NG Digital · SEO Consulting Karachi</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
              SEO Consultant in Karachi
              <span className="block mt-2 text-primary text-3xl sm:text-4xl">Strategy and Direction — Not Execution Management</span>
            </h1>
            <p className="text-lg text-body mb-5">
              An <strong className="text-heading">SEO consultant in Karachi</strong> provides something different from what an SEO agency or full-service expert provides: strategic direction, documented deliverables, and expert judgment that your team can act on. The consultant tells you what needs to be done, why, and in what order. Your team — or your existing agency — implements it.
            </p>
            <p className="text-base text-body mb-5">
              This distinction matters because many Karachi businesses are paying for full-service SEO execution when what they actually need is senior strategic direction for a team that already has the capacity to execute. Understanding which model fits your situation — and choosing the wrong one — is the difference between a PKR 40,000/month consulting engagement and a PKR 120,000/month full-service retainer that only half-fits your needs.
            </p>
            <p className="text-base text-body mb-8">
              This page is written by <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link>, a Google-certified <Link to="/" className="text-primary hover:underline">SEO expert in Karachi</Link>. For businesses needing full execution managed externally, see <Link to="/seo-agency-karachi" className="text-primary hover:underline">NG Digital SEO Agency</Link>. For pricing context, see the <Link to="/seo-expert-cost-karachi" className="text-primary hover:underline">SEO expert cost guide</Link>.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">What this page covers that nothing else on this site does</p>
                  <div className="grid sm:grid-cols-2 gap-1 mt-2">
                    {[
                      "Consultant vs expert — exact semantic distinction",
                      "5 Karachi business profiles — who needs consulting",
                      "6 engagement types with real deliverable specifics",
                      "The fractional SEO consultant model",
                      "The second-opinion review",
                      "5 real Karachi consulting scenarios",
                      "How to get full value from a consulting engagement",
                      "What each engagement type does NOT include",
                    ].map(item => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="text-xs text-body">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book a Consulting Call <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/seo-expert-cost-karachi" className="btn-ghost">Consulting Pricing →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. WHAT IS AN SEO CONSULTANT — definitional ══ */}
      <section className="section-padding surface-sunken" aria-label="What is an SEO consultant in Karachi">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Definition</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 heading-underline">
              What is an SEO Consultant in Karachi — and How Are They Different from an SEO Expert or Agency?
            </h2>
            <div className="space-y-5 text-body">
              <p>
                An <strong className="text-heading">SEO consultant in Karachi</strong> is an expert who provides strategic guidance and documented deliverables — audits, keyword architectures, content strategies, training programmes — without managing the ongoing execution of those strategies. The consultant is a director, not an executor. They identify keyword cannibalization risks between pages, map search intent to content structure, define where link equity should flow within a site, and establish the E-E-A-T signals your content needs to rank in competitive categories. Then your team implements those decisions.
              </p>
              <p>
                The distinction between a consultant, an expert, and an agency is often blurred in the Pakistani market because the same person sometimes offers all three. For clarity: an <strong className="text-heading">SEO expert</strong> typically handles both strategy and execution for a client — Naveed Ganatra as an <Link to="/" className="text-primary hover:underline">SEO expert in Karachi</Link> manages campaigns from keyword research through to link acquisition. An <strong className="text-heading">SEO agency</strong> provides the same but through a team structure. An <strong className="text-heading">SEO consultant</strong> stops at strategy and direction — they produce the deliverables that someone else implements.
              </p>
              <p>
                This difference has a specific implication for who should hire a consultant: if you have no one who can implement SEO recommendations — no developer, no content writer, no marketing team — a consulting engagement produces documents that sit unused. Consulting creates the most value when your organisation already has execution capacity but lacks the senior strategic direction to use that capacity correctly.
              </p>
              <p>
                In Karachi specifically, there is a significant and underserved market for consulting because many companies have invested in in-house marketing teams whose content and website work has poor search visibility — not because the team lacks capability, but because they lack the keyword architecture, content structure, and technical foundation that makes capability translate to search rankings. Consulting addresses the strategic gap without replacing the team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. WHO NEEDS CONSULTING ══ */}
      <section className="section-padding" aria-label="Who needs an SEO consultant in Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Is Consulting Right for You?</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Five Karachi Business Profiles — Who Needs Consulting and Who Needs Full Service
            </h2>
            <p className="text-body">
              The most expensive mistake in this decision is paying for full-service SEO when you need consulting, or paying for consulting when you need execution. These five profiles make the decision concrete.
            </p>
          </div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {whoNeedsConsulting.map((profile) => (
              <div key={profile.profile}
                className={`rounded-xl border-2 overflow-hidden ${profile.needsConsulting ? "border-green-200 bg-green-50/20" : "border-amber-200 bg-amber-50/20"}`}>
                <div className="px-5 py-3 border-b flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-heading text-sm">{profile.profile}</h3>
                  {profile.needsConsulting
                    ? <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-semibold shrink-0">Consulting fits</span>
                    : <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1 rounded-full font-semibold shrink-0">Full service fits better</span>
                  }
                </div>
                <div className="p-5 grid sm:grid-cols-2 gap-5">
                  <div className="space-y-3">
                    <p className="text-sm text-body leading-relaxed">{profile.description}</p>
                    {!profile.needsConsulting && profile.better && (
                      <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3">
                        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-body">
                          Better fit: <Link to={profile.link || "/"} className="text-primary font-semibold hover:underline">{profile.better} →</Link>
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="rounded-lg bg-card border p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">Real Karachi example</p>
                    <p className="text-xs text-body leading-relaxed italic">"{profile.example}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. SIX ENGAGEMENT TYPES — the core section ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO consulting engagement types Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">What You Actually Get</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Six SEO Consulting Engagement Types — With Real Deliverable Specifics
            </h2>
            <p className="text-body">
              Generic descriptions of consulting services tell you nothing useful. These six engagement types are described with exactly what you receive, what you do with it, and what is specifically not included.
            </p>
          </div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {engagementTypes.map((eng, i) => (
              <div key={eng.type} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-4 border-b flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <eng.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-heading text-base">{eng.type}</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <span className="text-xs bg-muted text-subtle px-2 py-0.5 rounded">{eng.model}</span>
                      <span className="text-xs bg-muted text-subtle px-2 py-0.5 rounded">{eng.timeline}</span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">{eng.price}</span>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">Who this is for</p>
                    <p className="text-sm text-body leading-relaxed">{eng.forWho}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">What you receive</p>
                    <ul className="space-y-2">
                      {eng.whatYouReceive.map(item => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          <span className="text-sm text-body">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-lg bg-primary/5 border border-primary/15 p-3">
                      <p className="text-xs font-bold text-primary mb-1">What you do with it</p>
                      <p className="text-xs text-body leading-relaxed">{eng.whatYouDoWithIt}</p>
                    </div>
                    <div className="rounded-lg bg-red-50/40 border border-red-200 p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <XCircle className="h-3.5 w-3.5 text-red-500" />
                        <p className="text-xs font-bold text-red-700">Not included</p>
                      </div>
                      <p className="text-xs text-body leading-relaxed">{eng.notIncluded}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. KARACHI CONSULTING SCENARIOS ══ */}
      <section className="section-padding" aria-label="Karachi SEO consulting real scenarios">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">In Practice</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Five Real Karachi Consulting Scenarios — What the Problem Was, What Consulting Delivered
            </h2>
            <p className="text-body">
              Generic consulting descriptions do not help you assess whether consulting is the right choice for your specific situation. These five scenarios describe the business context, the consulting engagement, and what happened.
            </p>
          </div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {karachiScenarios.map((sc, i) => (
              <div key={sc.scenario} className="metric-card">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                  <h3 className="font-semibold text-heading text-sm">{sc.scenario}</h3>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">The situation</p>
                    <p className="text-xs text-body leading-relaxed">{sc.context}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-2">The consulting engagement</p>
                    <p className="text-xs text-body leading-relaxed">{sc.consulting}</p>
                  </div>
                  <div className="rounded-lg bg-primary/5 border border-primary/15 p-3">
                    <p className="text-xs font-bold text-primary mb-2">The outcome</p>
                    <p className="text-xs text-body leading-relaxed">{sc.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. HOW TO GET VALUE ══ */}
      <section className="section-padding surface-sunken" aria-label="How to get value from SEO consulting">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Getting Full Value</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              How to Get Maximum Value from an SEO Consulting Engagement
            </h2>
            <p className="text-body mb-8">
              Consulting engagements fail when strategy documents are not implemented, implemented incorrectly, or implemented in the wrong order. These four steps ensure the engagement produces results rather than deliverables that sit in a folder.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {gettingValue.map(step => (
                <div key={step.step} className="metric-card relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{step.step}</div>
                  <span className="text-xs font-mono font-bold text-primary mb-2 block">{step.step}</span>
                  <h3 className="font-semibold text-heading mb-3 text-sm pr-8">{step.title}</h3>
                  <p className="text-sm text-body leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. FAQ ══ */}
      <section className="section-padding" aria-label="SEO consultant Karachi FAQ">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About SEO Consulting in Karachi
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

      {/* ══ 8. CROSS-LINKS ══ */}
      <section className="section-padding surface-sunken" aria-label="Related SEO services">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Related Services</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">Other Ways NG Digital Works with Karachi Businesses</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: "SEO Expert Karachi", href: "/", sub: "Full strategy + execution managed" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "Team-based full-service" },
                { label: "SEO Expert Cost", href: "/seo-expert-cost-karachi", sub: "Pricing for all engagement types" },
                { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "10 questions before you commit" },
                { label: "Freelance vs Agency", href: "/freelance-seo-expert-karachi", sub: "Which model fits your business" },
                { label: "Credentials & Verification", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually mean" },
                { label: "SEO Audit", href: "/seo-audit", sub: "Standalone technical audit" },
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

      <CtaBanner heading="Not Sure Whether You Need Consulting or Full Service? Start With a Free Call." />
    </main>
  </Layout>
);

export default SeoConsulting;
