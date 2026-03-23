import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, XCircle, AlertTriangle,
  Users, User, DollarSign, Clock, Target, BarChart3,
  Shield, Zap, Info, Star,
} from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import JsonLd, { buildBreadcrumb, buildWebPage } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";

/* ─── Schema ─── */
const breadcrumb = buildBreadcrumb([
  { name: "Home", url: "https://seoexpertinkarachi.com/" },
  { name: "SEO Expert in Karachi", url: "https://seoexpertinkarachi.com/" },
  { name: "Freelance SEO Expert Karachi", url: "https://seoexpertinkarachi.com/freelance-seo-expert-karachi" },
]);

const webPage = buildWebPage({
  name: "Freelance SEO Expert in Karachi — The Independent Full-Service Model Explained",
  description: "What a freelance SEO expert in Karachi actually is, why the independent specialist model outperforms agencies for most Karachi SMBs, how to verify one has real capability, and when an agency is genuinely the better choice.",
  url: "https://seoexpertinkarachi.com/freelance-seo-expert-karachi",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Freelance SEO Expert in Karachi — The Independent Full-Service Model Explained",
  description: "The honest guide to the freelance SEO expert model in Karachi — the principal-agent problem, capacity math, when independent beats agency, and how to verify real capability.",
  author: {
    "@type": "Person",
    name: "Naveed Ganatra",
    url: "https://seoexpertinkarachi.com/",
    sameAs: ["https://pk.linkedin.com/in/naveed-ganatra-search-engine-optimization-specialist"],
  },
  publisher: { "@type": "Organization", name: "NG Digital", url: "https://seoexpertinkarachi.com/" },
  url: "https://seoexpertinkarachi.com/freelance-seo-expert-karachi",
  dateModified: "2026-03-01",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a freelance SEO expert in Karachi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A freelance SEO expert in Karachi is an independent SEO professional who works directly with clients without the overhead structure of an agency — no account managers, no junior staff layers, no departmentalised execution. The term covers a wide spectrum: at one end, a Fiverr gig worker doing keyword stuffing for PKR 2,000; at the other, a senior independent specialist with 10+ years of experience, a full enterprise tool stack, and a track record of verifiable campaign results across multiple industries. These two ends of the spectrum should not be compared as if they are the same thing. The relevant question is not 'freelancer vs agency' but 'which specific individual has the demonstrated capability to run my specific campaign' — and whether they are doing it independently or through an agency structure is secondary to that question.",
      },
    },
    {
      "@type": "Question",
      name: "What is the principal-agent problem in SEO agencies and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The principal-agent problem in SEO agencies describes the misalignment between what you want (maximum SEO performance) and what your account manager is incentivised to deliver (client retention and minimal escalation). When you hire an agency, the person selling you the engagement is rarely the person executing it. Your account manager's performance is measured by how many clients they retain and how few complaints they escalate — not by your search rankings. An independent SEO expert who works directly on your campaign has their reputation and client retention tied directly to your results. Their incentive and yours are aligned: if your campaign succeeds, they retain the client. If it fails, they lose the engagement. This direct accountability structure fundamentally changes the quality and attention your campaign receives.",
      },
    },
    {
      "@type": "Question",
      name: "How many clients should a freelance SEO expert in Karachi handle at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A senior independent SEO expert running full-service campaigns — technical SEO, content strategy, link building, and reporting — can handle 8 to 12 clients simultaneously at a quality standard. Beyond that, execution quality degrades because each campaign requires active monitoring, monthly strategy adjustments, and responsive communication. Agency account managers in Pakistan typically manage 20 to 30 accounts simultaneously, with the actual SEO work done by a separate team of junior specialists. The capacity math is straightforward: 8 clients receiving a senior expert's focused attention versus 25 accounts receiving a junior's divided attention — the former will outperform for the same monthly fee.",
      },
    },
    {
      "@type": "Question",
      name: "How do I verify a freelance SEO expert in Karachi has full-service capability?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To verify a freelance SEO expert has genuine full-service capability: First, ask to see their active Ahrefs or SEMrush subscription — not a screenshot, but a live session showing their account. A senior independent expert pays for enterprise tools; someone without them cannot run proper keyword research or competitor analysis. Second, ask them to walk you through a technical audit they ran for a recent client — the depth of their explanation reveals whether they personally executed the work or are describing someone else's output. Third, ask for Google Search Console data from three different campaign types (local, e-commerce, B2B) — breadth of verifiable experience across campaign types is the strongest capability signal. Fourth, ask about their link building process specifically — which publications they target, how they approach outreach, what their success rate is. A generalist freelancer will give vague answers; a specialist will be specific and quick.",
      },
    },
    {
      "@type": "Question",
      name: "When is a full SEO agency genuinely better than a freelance expert?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A full SEO agency is genuinely better than a freelance expert in four specific situations: (1) You need simultaneous SEO across 5+ locations or markets and the volume of content production required exceeds one person's capacity. (2) You need SEO integrated with paid search, social media, and PR as a unified channel — an agency with dedicated teams for each discipline handles this without coordination overhead. (3) Your business requires 24/7 monitoring and same-day response to algorithm changes or technical emergencies — a single individual cannot guarantee this coverage. (4) You are a large enterprise needing programmatic SEO at scale — thousands of pages, international hreflang architecture, JavaScript rendering at scale — where team specialisation becomes genuinely necessary. For the vast majority of Karachi SMBs, none of these four conditions apply.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a freelance SEO expert cost in Karachi compared to an agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A senior freelance SEO expert in Karachi charges PKR 25,000 to PKR 150,000/month depending on campaign scope and keyword competition — typically 20 to 40% less than an agency delivering equivalent quality work, because there is no account management overhead, office costs, or agency profit margin layered on top of the execution cost. The caveat: a low-quality freelancer at PKR 5,000/month and a high-quality senior specialist at PKR 80,000/month are both 'freelancers' — the price difference reflects genuine capability, not just overhead. A PKR 30,000 agency retainer buying junior-executed SEO is not comparable to a PKR 30,000 senior specialist retainer. Compare what the work actually is, not the label on the provider.",
      },
    },
  ],
};

/* ─── The three tiers of freelancer — the key reframe ─── */
const freelancerSpectrum = [
  {
    tier: "Tier 1 — Platform Gig Worker",
    range: "PKR 2,000 – 15,000/month",
    colour: "red",
    description: "Found on Fiverr, Upwork, and local Facebook groups. Executes predefined tasks without strategy: submitting your site to directories, writing keyword-dense articles, generating automated backlinks. No audit, no keyword research, no competitor analysis, no reporting beyond a PDF of links built.",
    capability: ["Basic on-page fixes if templated", "Directory submissions", "Keyword-stuffed articles"],
    cannotDo: ["Technical SEO audit", "Search intent classification", "Competitive gap analysis", "High-DR link acquisition"],
    whenAppropriate: "One-time specific tasks with defined outputs — 'optimise the title tags on these 10 pages.' Never for ongoing strategic SEO.",
  },
  {
    tier: "Tier 2 — Generalist Freelancer",
    range: "PKR 15,000 – 40,000/month",
    colour: "amber",
    description: "A marketing professional or semi-specialist who does SEO among other services. Some genuine knowledge, usually tool access, but limited depth in any one discipline. Content strategy exists but lacks topical authority architecture. Link building is usually directory-based or outreach without domain rating targeting.",
    capability: ["Technical audit (basic)", "On-page optimisation", "Local SEO fundamentals", "Monthly reporting"],
    cannotDo: ["Topical authority cluster architecture", "High-DR link acquisition from named publications", "Technical SEO at scale (JS rendering, log files)", "Competitive AI Overview optimisation"],
    whenAppropriate: "Local businesses with low competition, straightforward keyword targets, and modest budgets. Not appropriate for competitive industries.",
  },
  {
    tier: "Tier 3 — Senior Independent Specialist",
    range: "PKR 40,000 – 200,000+/month",
    colour: "green",
    description: "An independent expert with 5–15+ years of focused SEO experience, full enterprise tool stack, and verifiable campaign results across multiple industries. Executes every discipline at agency quality level — often better, because every decision is made and implemented by the same senior brain rather than distributed across departments.",
    capability: ["Full technical audit + remediation", "Topical authority content architecture", "High-DR link acquisition (named publications)", "E-E-A-T signal architecture for YMYL", "AI Overview and featured snippet optimisation", "International and e-commerce SEO", "Search intent classification and keyword cannibalization mapping"],
    cannotDo: ["Simultaneous campaigns across 10+ markets", "24/7 emergency coverage", "Content at scale (15+ pieces/month)"],
    whenAppropriate: "The right choice for most Karachi SMBs, growing e-commerce businesses, and B2B companies with competitive keyword targets. Naveed Ganatra operates at this tier.",
  },
];

/* ─── The principal-agent problem — explained simply ─── */
const agencyIncentiveProblems = [
  {
    problem: "The account manager is measured on retention, not your rankings",
    detail: "Your account manager's quarterly review is based on client count retained and escalations avoided — not your organic traffic growth. A campaign that is underperforming but where the client has not noticed yet is managed differently from a campaign with a demanding client who checks Search Console weekly. Your attention and demands determine their effort more than your actual results do.",
    contrast: "An independent expert's only metric is whether your campaign produces results good enough that you renew. There is no retention team, no escalation path, and no way to hide underperformance behind process.",
  },
  {
    problem: "The person selling the engagement is not the person doing the work",
    detail: "Agency sales conversations feature senior people who understand SEO deeply. Execution is handed to whoever is available on the execution team — often a recent graduate following a checklist. This is not a criticism; it is the structural reality of how agencies operate at scale. The seniority you evaluated in the sales process is not in your campaign.",
    contrast: "With an independent specialist, the person you evaluate in the sales conversation is the person executing every month. The knowledge, judgment, and attention you assessed when deciding to hire is the knowledge, judgment, and attention your campaign actually receives.",
  },
  {
    problem: "Agency overhead is priced into your retainer without producing SEO value",
    detail: "A PKR 80,000/month agency retainer funds: your account manager's salary portion, content writer time, SEO analyst time, tools cost, office overhead, management cost, and profit margin. The actual senior SEO thinking applied to your campaign may represent PKR 15,000–25,000 of that budget. The rest is infrastructure.",
    contrast: "A PKR 80,000/month senior independent specialist applies the full budget — minus their own tool costs of approximately PKR 25,000/month — to your campaign thinking, execution, and link acquisition. Roughly twice the senior brain time for the same monthly investment.",
  },
  {
    problem: "Client capacity per person makes depth impossible at agency scale",
    detail: "An agency's economics require each account manager to handle 20–30 client accounts simultaneously. Even with execution teams, strategic attention — the campaign thinking that determines what to prioritise and why — is rationed across those 20–30 accounts. Your campaign receives its strategic budget whether or not that month is your most critical month for rankings.",
    contrast: "A senior independent expert with 8–12 clients can give your campaign genuine strategic attention every month — not a rationed portion of attention shared across 25 accounts.",
  },
];

/* ─── When independent beats agency — specific situations ─── */
const whenIndependentWins = [
  {
    situation: "Your campaign requires cross-discipline integration",
    explanation: "In an agency, your technical SEO findings go to the technical team, content needs go to the content team, and links go to the link team. The expert who identifies a technical issue with your keyword cannibalization does not automatically brief the content team. In an independent specialist model, one brain sees all the data simultaneously and makes integrated decisions — a significant advantage for campaigns where technical, content, and link factors interact.",
  },
  {
    situation: "Your industry requires deep domain knowledge",
    explanation: "Understanding why a healthcare or legal content piece needs YMYL-compliant E-E-A-T architecture, or why a B2B SaaS keyword cluster needs topical authority depth, requires judgment that comes from experience — not a checklist. A senior independent specialist with industry-specific experience brings this judgment to every decision. An agency generalist applies the same process to a dental clinic and a freight forwarder.",
  },
  {
    situation: "You need direct communication, not managed communication",
    explanation: "When something goes wrong with your rankings, you want to talk directly to the person who knows your campaign — not an account manager who will investigate and come back to you tomorrow. Direct access to the expert means faster diagnosis and faster response. This matters most during Google algorithm updates, technical emergencies, and competitive changes that require immediate strategic adjustment.",
  },
  {
    situation: "Your budget is PKR 30,000 – 120,000/month",
    explanation: "At this budget range, the economics of agency overhead mean that senior talent is not allocated to your account. You get the PKR 30,000 version of agency service — which typically means a junior account manager and templated execution. The same PKR 30,000–120,000 invested in a senior independent specialist buys genuinely senior execution. The budget range where agency seniority becomes accessible starts around PKR 200,000+/month.",
  },
  {
    situation: "You value accountability over process theatre",
    explanation: "Agencies have processes: onboarding decks, monthly call cadences, reporting dashboards, escalation protocols. These processes are real — and they also create a layer of professional theatre that can be impressive without being effective. A senior independent specialist has less process and more accountability. If your rankings are not moving, there is no process layer to point to — just the work and the results.",
  },
];

/* ─── How to verify independent capability ─── */
const verificationSteps = [
  {
    step: "01",
    title: "Ask for a live tool session, not screenshots",
    detail: "Screenshots can be fabricated or borrowed. Ask the expert to share their screen and show you a live Ahrefs or SEMrush session for a current client site. This confirms they hold an active subscription, know how to use the tool at an advanced level, and have real campaigns to show. A senior independent specialist does this without hesitation. Someone without tool access will redirect to screenshots.",
  },
  {
    step: "02",
    title: "Ask them to walk through their last technical audit",
    detail: "Technical SEO execution reveals depth quickly. Ask them to walk you through the findings of a technical audit from a recent client — not the report, but their thinking: 'Why did you prioritise this fix over that one? What was the expected impact? What actually happened?' A senior specialist will mention Core Web Vitals remediation, crawl budget considerations, and how technical fixes interact with keyword rankings. Generic answers that could have come from a checklist reveal someone describing work they did not personally do.",
  },
  {
    step: "03",
    title: "Ask for three different campaign types with GSC data",
    detail: "A genuinely experienced independent specialist has run diverse campaigns — local service businesses, e-commerce, B2B. Breadth across campaign types signals real depth. Ask for Google Search Console data from a local campaign, an e-commerce campaign, and a B2B or lead-generation campaign. The variety tells you about their actual scope. Bonus: ask how they distributed link equity across the site in each campaign — the answer distinguishes a strategist from an executor.",
  },
  {
    step: "04",
    title: "Ask exactly how many clients they currently manage",
    detail: "A senior independent specialist managing 8–12 full-service clients is operating at sustainable quality. More than 15 active full-service clients means either capacity is being stretched or some campaigns are receiving superficial attention. The number is also a proxy for honesty — someone who tells you exactly how many clients they have and why that number works is more trustworthy than someone who is vague about it.",
  },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const tierColour: Record<string, { border: string; bg: string; badge: string; text: string }> = {
  red:   { border: "border-red-200",   bg: "bg-red-50/30",   badge: "bg-red-50 text-red-700",   text: "text-red-700" },
  amber: { border: "border-amber-200", bg: "bg-amber-50/30", badge: "bg-amber-50 text-amber-700", text: "text-amber-700" },
  green: { border: "border-green-200", bg: "bg-green-50/30", badge: "bg-green-50 text-green-700", text: "text-green-700" },
};

/* ─── PAGE ─── */
const FreelanceSeoExpertKarachi = () => (
  <Layout>
    <SeoHead
      title="Freelance SEO Expert in Karachi — The Independent Specialist Model Explained"
      description="What a freelance SEO expert in Karachi actually is, why the senior independent specialist model outperforms most agencies for Karachi SMBs, the principal-agent problem agencies won't mention, and how to verify real capability."
      canonical="https://seoexpertinkarachi.com/freelance-seo-expert-karachi"
    />
    <JsonLd data={breadcrumb} />
    <JsonLd data={webPage} />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />

    <main>

      {/* ══ 1. HERO ══ */}
      <section className="hero-surface section-padding" aria-label="Freelance SEO expert Karachi">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-4">NG Digital · Karachi · Independent Specialist Model</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.1]">
              Freelance SEO Expert in Karachi
              <span className="block mt-2 text-primary text-3xl sm:text-4xl">Why "Freelancer vs Agency" is the Wrong Question</span>
            </h1>
            <p className="text-lg text-body mb-5">
              The comparison between a freelance SEO expert and an SEO agency is typically framed as a trade-off between cost and capability. This framing is wrong — and it is wrong in a way that costs most Karachi businesses money. The real spectrum runs from a PKR 2,000 Fiverr gig to a PKR 150,000/month senior independent specialist, and these are not the same thing. The agency model, meanwhile, is not a guarantee of quality — it is a structure, with specific advantages and specific failure modes.
            </p>
            <p className="text-base text-body mb-5">
              This page makes a specific argument: for the majority of Karachi SMBs with budgets between PKR 30,000 and PKR 150,000/month, a senior independent SEO specialist consistently outperforms an agency at the same price point — not because agencies are bad, but because of a structural problem called the principal-agent problem that most agencies will not explain to you. Understanding this problem is the most important thing you can know before deciding how to spend your SEO budget.
            </p>
            <p className="text-base text-body mb-8">
              Written by <Link to="/" className="text-primary hover:underline">Naveed Ganatra</Link>, an <Link to="/" className="text-primary hover:underline">SEO expert in Karachi</Link> who operates as a senior independent specialist — so this is not a neutral perspective. The argument is made honestly, including the situations where an agency is genuinely the better choice. Related guides: <Link to="/seo-expert-cost-karachi" className="text-primary hover:underline">what SEO costs</Link> and <Link to="/how-to-hire-seo-expert-karachi" className="text-primary hover:underline">how to hire an SEO expert</Link>.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-heading text-sm mb-1">What this page covers that no other page on this site does</p>
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 mt-2">
                    {[
                      "The three-tier freelancer spectrum",
                      "The principal-agent problem — explained simply",
                      "The capacity math (8 vs 25 clients per person)",
                      "The overhead cost of agency structure",
                      "5 specific situations where independent wins",
                      "4 situations where agency genuinely wins",
                      "How to verify independent full-service capability",
                      "What the senior independent model looks like in practice",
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
              <Link to="/" className="btn-primary">
                See NG Digital — Senior Independent Specialist <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/seo-expert-cost-karachi" className="btn-ghost">What SEO Costs →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. THE FREELANCER SPECTRUM — reframe first ══ */}
      <section className="section-padding surface-sunken" aria-label="The freelancer spectrum in Karachi SEO">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Reframe</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              What "Freelance SEO Expert" Actually Means — Three Very Different Things
            </h2>
            <p className="text-body mb-8">
              The word "freelancer" in the SEO context covers a PKR 2,000 Fiverr gig and a PKR 200,000/month senior independent specialist. Treating them as the same category is like calling a medical student and a consultant surgeon both "doctors." The label is technically accurate; the capability comparison is not. Before evaluating any freelancer vs agency comparison, identify which tier of the freelancer spectrum you are actually comparing.
            </p>
            <div className="space-y-5">
              {freelancerSpectrum.map(tier => {
                const c = tierColour[tier.colour];
                return (
                  <div key={tier.tier} className={`rounded-xl border-2 ${c.border} ${c.bg} overflow-hidden`}>
                    <div className="px-6 py-4 border-b border-current/10 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="font-bold text-heading text-base">{tier.tier}</h3>
                          <span className={`text-xs px-3 py-1 rounded-full font-semibold ${c.badge}`}>{tier.range}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 grid sm:grid-cols-3 gap-5">
                      <div className="sm:col-span-2 space-y-4">
                        <p className="text-sm text-body leading-relaxed">{tier.description}</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-green-700 mb-2">Can do</p>
                            <ul className="space-y-1">
                              {tier.capability.map(cap => (
                                <li key={cap} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600 shrink-0 mt-0.5" />
                                  <span className="text-xs text-body">{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-red-700 mb-2">Cannot do</p>
                            <ul className="space-y-1">
                              {tier.cannotDo.map(cap => (
                                <li key={cap} className="flex items-start gap-2">
                                  <XCircle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                                  <span className="text-xs text-body">{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className={`rounded-lg border ${c.border} p-4`}>
                        <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${c.text}`}>When appropriate</p>
                        <p className="text-xs text-body leading-relaxed">{tier.whenAppropriate}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. THE PRINCIPAL-AGENT PROBLEM ══ */}
      <section className="section-padding" aria-label="The principal-agent problem in SEO agencies">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">What Agencies Won't Tell You</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Principal-Agent Problem — Why Agency Structure Undermines Campaign Quality
            </h2>
            <p className="text-body">
              The principal-agent problem is an economics concept describing what happens when the person making decisions (the agent) has different incentives from the person bearing the consequences (the principal — you). In SEO agencies, this plays out four specific ways that consistently reduce the quality of your campaign.
            </p>
          </div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {agencyIncentiveProblems.map((prob, i) => (
              <div key={prob.problem} className="rounded-xl border bg-card overflow-hidden">
                <div className="px-5 py-3 border-b flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 rounded px-2 py-1 shrink-0">0{i + 1}</span>
                  <h3 className="font-semibold text-heading text-sm">{prob.problem}</h3>
                </div>
                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-2">How this plays out in agency structure</p>
                    <p className="text-sm text-body leading-relaxed">{prob.detail}</p>
                  </div>
                  <div className="p-5 bg-primary/3">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2">How the independent model addresses it</p>
                    <p className="text-sm text-body leading-relaxed">{prob.contrast}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="max-w-4xl mx-auto mt-6 rounded-xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-body">
                <strong className="text-heading">This is not an argument that agencies are bad.</strong> Large agencies with high minimums (PKR 200,000+/month) solve some of these problems by assigning genuinely senior people to accounts and building accountability into their process. The principal-agent problem is most damaging at the PKR 30,000–120,000/month price range where most Karachi businesses operate — because at that price, agencies cannot afford to allocate senior talent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. THE CAPACITY MATH ══ */}
      <section className="section-padding surface-sunken" aria-label="SEO capacity math freelancer vs agency">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">The Numbers</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              The Capacity Math — How Much Attention Your Campaign Actually Gets
            </h2>
            <p className="text-body mb-8">
              Attention is the scarce resource in SEO. Strategy, keyword cannibalization decisions, link acquisition targets, content quality judgment — all of these require senior human attention applied specifically to your campaign. Here is the math on how much of that attention you actually get in each model.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {[
                {
                  label: "Agency model (typical mid-tier)",
                  icon: Users,
                  colour: "amber",
                  items: [
                    { label: "Account manager client load", value: "20–30 accounts" },
                    { label: "Strategic thinking per client", value: "~2–4 hours/month" },
                    { label: "Execution done by", value: "Junior team members" },
                    { label: "Senior brain in your campaign", value: "Limited — sales & QA review only" },
                    { label: "Your campaign as % of their attention", value: "3–5%" },
                  ],
                },
                {
                  label: "Senior independent specialist",
                  icon: User,
                  colour: "green",
                  items: [
                    { label: "Maximum client load for quality", value: "8–12 accounts" },
                    { label: "Strategic thinking per client", value: "6–12 hours/month" },
                    { label: "Execution done by", value: "The expert themselves" },
                    { label: "Senior brain in your campaign", value: "Every decision, every month" },
                    { label: "Your campaign as % of their attention", value: "8–12%" },
                  ],
                },
              ].map(col => {
                const isGreen = col.colour === "green";
                return (
                  <div key={col.label} className={`rounded-xl border-2 ${isGreen ? "border-green-200 bg-green-50/20" : "border-amber-200 bg-amber-50/20"} overflow-hidden`}>
                    <div className={`px-5 py-3 border-b flex items-center gap-2 ${isGreen ? "border-green-200" : "border-amber-200"}`}>
                      <col.icon className={`h-5 w-5 ${isGreen ? "text-green-700" : "text-amber-700"}`} />
                      <p className={`font-semibold text-sm ${isGreen ? "text-green-700" : "text-amber-700"}`}>{col.label}</p>
                    </div>
                    <div className="p-4 space-y-3">
                      {col.items.map(item => (
                        <div key={item.label} className="flex justify-between items-start gap-4 text-xs">
                          <span className="text-subtle">{item.label}</span>
                          <span className="font-semibold text-heading text-right shrink-0">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">The practical implication:</strong> A mid-tier Karachi agency's account manager handling 25 clients gives your campaign roughly 2–4 hours of strategic attention per month — and then delegates execution to a junior team. A senior independent specialist with 10 clients gives your campaign 6–12 hours of senior attention per month, personally executing every decision. The organic traffic and keyword position outcomes of these two attention levels are not comparable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. WHEN INDEPENDENT WINS — specific situations ══ */}
      <section className="section-padding" aria-label="When independent SEO expert beats agency Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Five Specific Situations</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              When a Senior Independent SEO Expert Outperforms an Agency for Karachi Businesses
            </h2>
            <p className="text-body">
              These are not generic advantages. Each situation describes a specific business context where the structural advantages of the independent model produce better outcomes than agency structure at the same budget.
            </p>
          </div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {whenIndependentWins.map((item, i) => (
              <div key={item.situation} className="metric-card flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">{i + 1}</div>
                <div>
                  <h3 className="font-semibold text-heading mb-2 text-sm">{item.situation}</h3>
                  <p className="text-sm text-body leading-relaxed">{item.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. WHEN AGENCY GENUINELY WINS — the honest counterpoint ══ */}
      <section className="section-padding surface-sunken" aria-label="When an agency is the better choice">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3">Honest Counterpoint</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 heading-underline">
              Four Situations Where an Agency Is Genuinely the Right Choice
            </h2>
            <p className="text-body mb-8">
              The principal-agent problem is real, but it is not the only factor. There are specific situations where the agency model's structural advantages — team scale, specialisation, and 24/7 capacity — genuinely outweigh the independent model's benefits.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: "You need simultaneous SEO across 5+ locations",
                  body: "A single expert managing national campaigns across Karachi, Lahore, Islamabad, Faisalabad, and Multan simultaneously — with unique content, local citations, and GBP optimisation for each — exceeds sustainable one-person capacity. The volume of execution required genuinely benefits from team scale.",
                },
                {
                  title: "You need integrated channel management",
                  body: "If your marketing requires SEO, paid search, social media, and PR to operate as a unified channel with shared data and coordinated execution, an agency with dedicated teams for each discipline handles the integration overhead better than an independent specialist whose focus is SEO specifically.",
                },
                {
                  title: "You need guaranteed same-day response and 24/7 monitoring",
                  body: "A single person cannot guarantee 24/7 monitoring or same-day response to technical emergencies across all clients simultaneously. If your business genuinely requires this level of coverage — a large e-commerce site during peak season, a financial services platform during market volatility — agency structure provides it more reliably.",
                },
                {
                  title: "You need programmatic SEO at scale",
                  body: "Programmatic SEO — building and optimising thousands of pages systematically, managing international hreflang architecture across dozens of markets, or handling JavaScript rendering at scale — benefits from team specialisation. These are genuine technical scale problems where the right agency with the right specialists outperforms one expert.",
                },
              ].map(item => (
                <div key={item.title} className="metric-card-accent">
                  <h3 className="font-semibold text-heading mb-2 text-sm">{item.title}</h3>
                  <p className="text-sm text-body leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
              <p className="text-sm text-body">
                <strong className="text-heading">For the majority of Karachi SMBs:</strong> None of the four agency-wins conditions apply. Single-market businesses with PKR 30,000–150,000/month budgets, focused keyword targets, and campaigns in one city are served better by a senior independent specialist. <Link to="/seo-agency-karachi" className="text-primary font-semibold hover:underline">NG Digital also operates a full agency →</Link> for clients who have scaled to the point where those four conditions apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. HOW TO VERIFY CAPABILITY ══ */}
      <section className="section-padding" aria-label="How to verify freelance SEO expert capability Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">Verification Framework</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How to Verify a Freelance SEO Expert Has Full-Service Capability
            </h2>
            <p className="text-body">
              The freelancer spectrum makes verification essential. A Tier 1 platform gig worker and a Tier 3 senior independent specialist both call themselves freelance SEO experts. These four steps separate them reliably.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {verificationSteps.map(step => (
              <div key={step.step} className="metric-card relative overflow-hidden">
                <div className="absolute top-4 right-4 text-5xl font-black text-primary/5 leading-none select-none">{step.step}</div>
                <span className="text-xs font-mono font-bold text-primary mb-2 block">{step.step}</span>
                <h3 className="font-semibold text-heading mb-3 text-sm pr-8">{step.title}</h3>
                <p className="text-sm text-body leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
          <div className="max-w-4xl mx-auto mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
            <p className="text-sm text-body">
              <strong className="text-heading">Apply these steps to NG Digital too.</strong> Naveed Ganatra operates as a senior independent specialist with a full enterprise tool stack, verifiable campaign results across local, e-commerce, and B2B campaigns, and a client list sized for quality attention. All four verification steps above can be applied in a free consultation — and the answers will be specific. <Link to="/how-to-hire-seo-expert-karachi" className="text-primary font-semibold hover:underline">Full hiring due diligence guide →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ══ 8. FAQ ══ */}
      <section className="section-padding surface-sunken" aria-label="FAQ freelance SEO expert Karachi">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="section-eyebrow mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Questions About the Freelance SEO Expert Model in Karachi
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

      {/* ══ 9. CROSS-LINKS ══ */}
      <section className="section-padding" aria-label="Related SEO resources">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <p className="section-eyebrow mb-3 text-center">Next Steps</p>
            <h2 className="text-2xl font-bold mb-6 text-center text-heading">Related Resources</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: "SEO Expert in Karachi", href: "/", sub: "Naveed Ganatra — independent specialist" },
                { label: "What SEO Costs", href: "/seo-expert-cost-karachi", sub: "Budget tiers and ROI framework" },
                { label: "How to Hire an SEO Expert", href: "/how-to-hire-seo-expert-karachi", sub: "10 questions and contract checklist" },
                { label: "SEO Consulting", href: "/seo-consulting", sub: "Advisory without execution" },
                { label: "Credentials & Verification", href: "/google-certified-seo-expert-pakistan", sub: "What certifications actually mean" },
                { label: "SEO Agency Karachi", href: "/seo-agency-karachi", sub: "For when full agency scale is needed" },
              ].map(l => (
                <Link key={l.label} to={l.href} className="metric-card text-center group">
                  <p className="font-semibold text-heading text-xs group-hover:text-primary transition-colors mb-1">{l.label}</p>
                  <p className="text-xs text-subtle">{l.sub}</p>
                </Link>
              ))}
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-center">
              <p className="text-sm text-body">
                <strong className="text-heading">Ready to evaluate NG Digital against this framework?</strong>{" "}
                <a href="https://wa.me/923232877850" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  WhatsApp for a free consultation →
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner heading="Work Directly with the SEO Expert — Not Their Account Manager" />
    </main>
  </Layout>
);

export default FreelanceSeoExpertKarachi;
